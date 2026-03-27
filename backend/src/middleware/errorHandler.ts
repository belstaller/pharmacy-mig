import { Request, Response, NextFunction } from 'express';

interface CustomError extends Error {
  statusCode?: number;
  code?: string;
}

export const errorHandler = (
  error: CustomError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal Server Error';

  // MongoDB duplicate key error
  if (error.code === '11000') {
    statusCode = 400;
    message = 'Duplicate field value entered';
  }

  // PostgreSQL duplicate key error
  if (error.code === '23505') {
    statusCode = 400;
    message = 'Duplicate field value entered';
  }

  // PostgreSQL foreign key constraint error
  if (error.code === '23503') {
    statusCode = 400;
    message = 'Foreign key constraint violation';
  }

  console.error(error);

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    }
  });
};