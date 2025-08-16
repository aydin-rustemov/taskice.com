import jwt from "jsonwebtoken";
import crypto from "crypto";

const accessTokenSecret = process.env.JWT_ACCESS_TOKEN_SECRET;
const accessTokenExpiresIn = process.env.JWT_ACCESS_TOKEN_EXPIRES_IN;

if (!accessTokenSecret) {
  throw new Error("Kritik xəta: JWT secret key-lər təyin edilməyib!");
}

export const generateAccessToken = (payload: object): string => {
  const token = jwt.sign(payload, accessTokenSecret, {
    expiresIn: Number(accessTokenExpiresIn),
  });
  return token;
};

export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const generateToken = (): string => {
  return crypto.randomBytes(40).toString("hex");
};

export const hashedToken = (token:string): string => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

export const verifyToken = (token: string): jwt.JwtPayload | string => {
  try {
    const decoded = jwt.verify(token, accessTokenSecret);
    return decoded;
  } catch (error) {
    throw error;
  }
};
