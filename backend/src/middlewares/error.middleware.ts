import { NextFunction, Request, Response } from 'express';

import { AppError } from '../utils/app-error';

export const errorMiddleware = (
  error: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(error);

  const statusCode =
    error instanceof AppError
      ? error.statusCode
      : 500;

  return res.status(statusCode).json({
    success: false,
    message:
      error.message || 'Internal Server Error',
  });
};