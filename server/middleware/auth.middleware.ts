import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { db, UserRecord } from '../db/index.js';

const JWT_SECRET = process.env.JWT_SECRET || 'skillgap-ai-super-secret-jwt-key-2026';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    fullName: string;
  };
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authentication required. Please log in.' });
      return;
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      res.status(401).json({ error: 'Malformed authentication token.' });
      return;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string; fullName: string };
    
    // Verify user still exists in database
    const user = db.findUserById(decoded.userId);
    if (!user) {
      res.status(401).json({ error: 'User session expired or user no longer exists.' });
      return;
    }

    req.user = {
      userId: user.id,
      email: user.email,
      fullName: user.fullName
    };

    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

export function generateToken(user: UserRecord): string {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      fullName: user.fullName
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}
