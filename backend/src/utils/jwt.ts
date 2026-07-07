import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const signToken = (payload: object) => jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'] });

export const verifyToken = <T extends object>(token: string): T => {
  return jwt.verify(token, env.jwtSecret) as T;
};
