import type { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';
import { ApiError } from '../utils/apiError.js';

export const validate = (schema: z.AnyZodObject) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse({ body: req.body, params: req.params, query: req.query });
      if (parsed.body !== undefined) {
        req.body = parsed.body;
      }
      if (parsed.params !== undefined) {
        req.params = parsed.params as Request['params'];
      }
      if (parsed.query !== undefined) {
        req.query = parsed.query as Request['query'];
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const message = error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ');
        next(new ApiError(400, message));
      } else {
        next(new ApiError(400, error instanceof Error ? error.message : 'Validation failed'));
      }
    }
  };
};
