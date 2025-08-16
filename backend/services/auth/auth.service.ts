import prisma from "../../DB/prisma";
import ApiError from "../../utils/ApiError";
import { bcryptPassword, comparePassword } from "../../utils/bcrypt";
import {
  generateToken,
  generateAccessToken,
  addDays,
  hashedToken,
} from "../../utils/jwt";
import { Prisma } from "@prisma/client";
import { sendResetPassword, sendVerifyEmail } from "../../utils/mailer";
import admin from "../../config/firebaseAdmin";

export const createUserService = async (
  fullName: string,
  email: string,
  _password: string
) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: email },
  });

  if (existingUser) {
    throw new ApiError(409, "email_already_registered");
  }
  const hashPassword = await bcryptPassword(_password);
  const generateMailToken = await generateToken();
  const hashMailToken = await hashedToken(generateMailToken);

  const newUser = await prisma.user.create({
    data: {
      fullName,
      email,
      password: hashPassword,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      createdAt: true,
    },
  });
  await prisma.actionToken.create({
    data: {
      userId: newUser.id,
      token: hashMailToken,
      type: "EMAIL_VERIFICATION",
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    },
  });
  const verifyLink = `${process.env.FRONTEND_URL}/verify-email?token=${generateMailToken}`;
  await sendVerifyEmail(email, verifyLink);
  return newUser;
};

export const loginUserService = async (
  email: string,
  password: string,
  ip?: string,
  userAgent?: string
) => {
  const user = await prisma.user.findUnique({ where: { email: email } });

  if (!user || !user.password) {
    throw new ApiError(401, "invalid_email_or_password");
  }

  const isPasswordCorrect = await comparePassword(password, user.password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "invalid_email_or_password");
  }

  const payload = {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
  };

  const access_token = generateAccessToken(payload );
  const refreshToken = generateToken();

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      expiresAt: addDays(new Date(), 7),
      userId: user.id,
      ipAddress: ip,
      userAgent: userAgent,
    },
  });
  const userResponse = {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
  };

  return {
    access_token,
    refreshToken,
    user: userResponse,
  };
};

export const refreshTokenService = async (token: string) => {
  const foundToken = await prisma.refreshToken.findUnique({
    where: { token: token },
    include: {
      user: {
        select: { id: true, fullName: true, email: true },
      },
    },
  });

  if (!foundToken) {
    throw new ApiError(403, "access_denied_invalid_refresh_token");
  }

  const isTokenExpired = new Date() > foundToken.expiresAt;

  if (isTokenExpired) {
    await prisma.refreshToken.delete({ where: { token: token } });
    throw new ApiError(403, "access_denied_refresh_token_expired");
  }

  await prisma.refreshToken.delete({
    where: { id: foundToken.id },
  });

  const newAccessToken = generateAccessToken({
    id: foundToken.user.id,
    fullName: foundToken.user.fullName,
    email: foundToken.user.email,
  });

  const newRefreshToken = generateToken();

  await prisma.refreshToken.create({
    data: {
      token: newRefreshToken,
      expiresAt: addDays(new Date(), 7),
      userId: foundToken.user.id,
      ipAddress: foundToken.ipAddress,
      userAgent: foundToken.userAgent,
    },
  });

  return { newAccessToken, newRefreshToken };
};

export const logoutService = async (token: string): Promise<void> => {
  try {
    await prisma.refreshToken.delete({
      where: { token: token },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return;
    }
    throw new ApiError(500, "logout_error");
  }
};

export const verifyEmailSevice = async (verify_email_token: string) => {
  const hashMailToken = hashedToken(verify_email_token);
  const actionToken = await prisma.actionToken.findUnique({
    where: { token: hashMailToken },
  });
  if (
    !actionToken ||
    actionToken.type !== "EMAIL_VERIFICATION" ||
    actionToken.expiresAt < new Date()
  ) {
    throw new ApiError(400, "verification_link_invalid_or_expired");
  }

  await prisma.user.update({
    where: {
      id: actionToken.userId,
    },
    data: {
      emailVerified: true,
    },
  });

  await prisma.actionToken.delete({
    where: {
      id: actionToken.id,
    },
  });
};

export const resendVeriftEmailSevice = async (email: string) => {
  const generateMailToken = generateToken();
  const hashMailToken = hashedToken(generateMailToken);
  console.log(email);

  const user = await prisma.user.findUnique({ where: { email: email } });

  console.log(user);

  if (!user) {
    throw new ApiError(404, "user_not_found");
  }
  if (user.emailVerified) {
    throw new ApiError(400, "account_verified");
  }

  await prisma.actionToken.deleteMany({
    where: {
      userId: user.id,
      type: "EMAIL_VERIFICATION",
    },
  });

  await prisma.actionToken.create({
    data: {
      userId: user.id,
      token: hashMailToken,
      type: "EMAIL_VERIFICATION",
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    },
  });
  const verifyLink = `${process.env.FRONTEND_URL}/verify-email?token=${generateMailToken}`;
  await sendVerifyEmail(email, verifyLink);
};

export const sendResetPasswordService = async (email: string) => {
  const user = await prisma.user.findUnique({ where: { email: email } });

  if (!user) {
    throw new ApiError(404, "user_not_found");
  }
  const generateMailToken = generateToken();
  const hashResetPasswordToken = hashedToken(generateMailToken);
  await prisma.actionToken.deleteMany({
    where: {
      userId: user.id,
      type: "PASSWORD_RESET",
    },
  });

  await prisma.actionToken.create({
    data: {
      userId: user.id,
      token: hashResetPasswordToken,
      type: "PASSWORD_RESET",
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    },
  });

  const verifyLink = `${process.env.FRONTEND_URL}/login/reset-password?token=${generateMailToken}`;
  await sendResetPassword(email, verifyLink);
};

export const resetPasswordSevice = async (
  verify_password_token: string,
  password: string
) => {
  const hashPasswordToken = hashedToken(verify_password_token);
  const actionToken = await prisma.actionToken.findUnique({
    where: { token: hashPasswordToken },
  });
  if (
    !actionToken ||
    actionToken.type !== "PASSWORD_RESET" ||
    actionToken.expiresAt < new Date()
  ) {
    throw new ApiError(400, "verification_link_invalid_or_expired");
  }
  const hashPassword = await bcryptPassword(password);
  await prisma.user.update({
    where: {
      id: actionToken.userId,
    },
    data: {
      password: hashPassword,
    },
  });

  await prisma.actionToken.deleteMany({
    where: {
      userId: actionToken.userId,
      type: "PASSWORD_RESET",
    },
  });
};

export const googleSignInService = async (
  idToken: string,
  ip?: string,
  userAgent?: string
) => {
  const decodedToken = await admin.auth().verifyIdToken(idToken);
  if (!decodedToken) {
    throw new ApiError(404, "gmail_decodedtoken_error");
  }
  const emailVerified = decodedToken.email_verified || false;
  const profileImage = decodedToken.picture || null;
  const googleId = decodedToken.uid;
  const email = decodedToken.email;
  const fullName = decodedToken.name || "Google user";

  if (!email) {
    throw new ApiError(400, "email_not_found_in_token");
  }

  const user = await prisma.user.findUnique({ where: { email: email } });

  if (!user) {
    const newUser = await prisma.user.create({
      data: {
        fullName,
        email,
        emailVerified,
        profileImage,
        googleId,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        profileImage: true,
      },
    });
    const access_token = generateAccessToken(newUser);
    const refreshToken = generateToken();
    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        expiresAt: addDays(new Date(), 7),
        userId:newUser.id,
        ipAddress: ip,
        userAgent: userAgent,
      },
    });
    return { access_token, refreshToken, user: newUser };
  }
  if (user) {
    if (user.emailVerified == false) {
      await prisma.user.update({
        where: {
          id: user.id,
        },
        data: {
          emailVerified: true,
        },
      });
    }
    const payload = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      profileImage: user.profileImage,
    };
    const access_token = generateAccessToken(payload);
    const refreshToken = generateToken();
      await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        expiresAt: addDays(new Date(), 7),
        userId:user.id,
        ipAddress: ip,
        userAgent: userAgent,
      },
    });
    return { access_token, refreshToken, user: payload };
  }
};
