import { Request, Response } from "express";
import {
  createUserService,
  googleSignInService,
  loginUserService,
  logoutService,
  refreshTokenService,
  resendVeriftEmailSevice,
  resetPasswordSevice,
  sendResetPasswordService,
  verifyEmailSevice,
} from "../../services/auth/auth.service";
import { z } from "zod";
import asyncHandler from "../../utils/asyncHandlerr";
import ApiError from "../../utils/ApiError";

const registerSchema = z
  .object({
    full_name: z.string().min(5, "full_name_min_length"), 
    email: z.string().email("invalid_email_format"),
    password: z.string().min(8, "password_min_length"), 
    confirm_password: z
      .string()
      .min(8, "confirm_password_min_length"), 
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "passwords_do_not_match", 
    path: ["confirm_password"],
  });

const loginSchema = z.object({
  email: z.string().email("invalid_email_format"), // Düzgün email formatı daxil edin
  password: z.string().min(8, "password_min_length"), // Şifrə ən azı 8 simvoldan ibarət olmalıdır
});

const googleSignInSchema = z.object({
  idToken: z
    .string({
      required_error: "google_id_token_required",
    })
    .min(1, "google_id_token_cannot_be_empty")
});

const resetPasswordSchema = z
  .object({
    verify_password_token: z.string(),
    password: z.string().min(8, "password_min_length"), 
    confirm_password: z
      .string()
      .min(8, "confirm_password_min_length"),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "passwords_do_not_match",
    path: ["confirm_password"],
  });

export const registerUser = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData = registerSchema.parse(req.body);

    const createUserData = await createUserService(
      validatedData.full_name,
      validatedData.email,
      validatedData.password
    );

    res.status(201).json({
      success: true,
      data: createUserData,
    });
  }
);

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const validateData = loginSchema.parse(req.body);
  const ip = req.ip;
  const userAgent = req.headers["user-agent"];

  const result = await loginUserService(
    validateData.email,
    validateData.password,
    ip,
    userAgent
  );
  res.cookie("access_token", result.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });
  res.cookie("refresh_token", result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: Number(process.env.COOKIE_REFLESH_EXPIRE),
  });
  res.status(200).json({
    success: true,
    data: {
      user: result.user,
    },
    message: "login_successful",
  });
});

export const refreshToken = asyncHandler(
  async (req: Request, res: Response) => {
    const cookie = req.cookies;
    if (!cookie.refresh_token) {
      throw new ApiError(401, "refresh_token_not_provided");
    }

    const token = await refreshTokenService(cookie.refresh_token);
    res.cookie("access_token", token.newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });
    res.cookie("refresh_token", token.newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: Number(process.env.COOKIE_REFLESH_EXPIRE),
    });

    res.status(200).json({
      success: true,
      message: "token_refreshed_successfully",
    });
  }
);

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refresh_token;
  await logoutService(refreshToken);
  res.clearCookie("access_token");
  res.clearCookie("refresh_token");
  res.json({ message: "logged_out_successfully" });
});

export const getMe = asyncHandler(async (req: any, res: Response) => {  
  res.status(200).json({ success: true, user: req.user });
});

export const verifyEmail = asyncHandler(async (req: any, res: Response) => {
  const { verify_email_token } = req.body;
  await verifyEmailSevice(verify_email_token);
  res.json({ success: true, message: "email_verified" });
});

export const resendVeriftEmail = asyncHandler(
  async (req: any, res: Response) => {
    const user = req.user;

    await resendVeriftEmailSevice(user.email);
    res.json({ success: true, message: "email_sent" });
  }
);

export const sendResetPassword = asyncHandler(
  async (req: Request, res: Response) => {
    const { email } = req.body;
    await sendResetPasswordService(email);
    res.json({ success: true, message:"password_email_sent" });
  }
);

export const resetPassword = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData = resetPasswordSchema.parse(req.body);

    await resetPasswordSevice(
      validatedData.verify_password_token,
      validatedData.password
    );
    res.json({ success: true, message: "password_changed_successfully" });
  }
);

export const googleSignIn = asyncHandler(
  async (req: Request, res: Response) => {
    const idToken = googleSignInSchema.parse(req.body);
    const ip = req.ip;
    const userAgent = req.headers["user-agent"];

    const result = await googleSignInService(idToken.idToken,ip, userAgent);


    res.cookie("access_token", result?.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });
    res.cookie("refresh_token", result?.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: Number(process.env.COOKIE_REFLESH_EXPIRE),
    });
    res.json({ success: true, message: "login_successful" });
  }
);
