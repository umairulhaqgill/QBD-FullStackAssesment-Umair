import { Request, Response, NextFunction } from 'express';
import { ValidationError, UniqueConstraintError, ForeignKeyConstraintError } from 'sequelize';
import { AppError } from '../utils/appError';
import { logger } from '../utils/logger';

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: 'error',
      message: err.message
    });
    return;
  }

  // Sequelize validation error
  if (err instanceof ValidationError) {
    const message = err.errors.map(e => e.message).join(', ');
    res.status(400).json({
      status: 'error',
      message: message || 'Validation error'
    });
    return;
  }

  // Sequelize unique constraint error
  if (err instanceof UniqueConstraintError) {
    res.status(400).json({
      status: 'error',
      message: 'Duplicate field value entered'
    });
    return;
  }

  // Sequelize foreign key constraint error
  if (err instanceof ForeignKeyConstraintError) {
    res.status(400).json({
      status: 'error',
      message: 'Invalid reference to related data'
    });
    return;
  }

  // Default error
  res.status(500).json({
    status: 'error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
};