import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import sanitize from 'mongo-sanitize';
import path from 'path';
import { env } from './config/env.js';
import { notFound, errorHandler } from './middlewares/errorMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.clientUrl, credentials: true }));
  app.use(compression());
  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));
  app.use((req: Request, _res: Response, next: NextFunction) => {
    (req as Request & { body: unknown; query: unknown; params: unknown }).body = sanitize(req.body);
    (req as Request & { body: unknown; query: unknown; params: unknown }).query = sanitize(req.query);
    (req as Request & { body: unknown; query: unknown; params: unknown }).params = sanitize(req.params);
    next();
  });

  app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
  app.get('/api/health', (_req: Request, res: Response) => res.json({ success: true, message: 'API healthy' }));

  app.use('/api/auth', authRoutes);
  app.use('/api/user', userRoutes);
  app.use('/api/resume', resumeRoutes);
  app.use('/api/ai', aiRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};
