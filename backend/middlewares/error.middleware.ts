// middlewares/error.middleware.ts

import { Request, Response, NextFunction } from 'express';
import ApiError from '../utils/ApiError';
import { z } from 'zod'; 

const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
  let statusCode = 500;
  let message = 'server_error';
  let errors: any[] | undefined = undefined;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
  } 
  else if (err instanceof z.ZodError) {
    statusCode = 400; 
    message = err.errors[0]?.message || 'validation_error'; 
    errors = err.errors.map(e => ({ field: e.path.join('.'), message: e.message }));
  }
  else {
    console.error('UNHANDLED ERROR:', err);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message: message,
      ...(errors && { details: errors }) 
    },
  });
};

export default errorMiddleware;