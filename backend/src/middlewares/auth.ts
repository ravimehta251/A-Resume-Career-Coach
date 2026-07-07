import type { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/apiError.js';
import { verifyToken } from '../utils/jwt.js';

export const protect = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Not authorized'));
  }

  try {
    const token = authHeader.split(' ')[1];
    req.user = verifyToken(token) as Express.Request['user'];
    next();
  } catch {
    next(new ApiError(401, 'Invalid token'));
  }
};

export const authorizeRoles = (...roles: Array<'Student' | 'Admin'>) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ApiError(403, 'Forbidden'));
    }

    next();
  };
};
