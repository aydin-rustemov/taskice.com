import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import jwt from 'jsonwebtoken';
import ApiError from "../utils/ApiError";

interface RequestWithUser extends Request {
  user?: string | jwt.JwtPayload;
}


export const authMiddleware = (
  req: RequestWithUser,
  res: Response,
  next: NextFunction
) => {
  const access_token = req.cookies.access_token;
  

  if (!access_token) {
    throw new ApiError (401,"token_expired_please_relogin")
  }
  
 try {
    const verifyJwt :any = verifyToken(access_token)
     req.user = verifyJwt
     
     next()

 } catch (error) {
     throw new ApiError (401,"token_expired_please_relogin")
 }

};
