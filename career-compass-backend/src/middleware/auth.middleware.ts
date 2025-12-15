import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth';
import { sendUnauthorized, sendForbidden } from '../utils/apiResponse';
import { AuthRequest } from '../types';

interface JwtPayload {
  id: string;
  email: string;
  userType: 'jobSeeker' | 'jobCreator';
  name: string;
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendUnauthorized(res, 'No token provided');
    }

    const token = authHeader.split(' ')[1];
    
    try {
      const decoded = verifyToken(token) as JwtPayload;
      req.user = {
        userId: decoded.id,
        email: decoded.email,
        userType: decoded.userType,
        name: decoded.name
      };
      next();
    } catch (error) {
      console.error('Token verification error:', error);
      return sendUnauthorized(res, 'Invalid or expired token');
    }
  } catch (error) {
    next(error);
  }
};

export const authorize = (...allowedTypes: ('jobSeeker' | 'jobCreator')[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return sendUnauthorized(res, 'Authentication required');
    }

    if (!allowedTypes.includes(req.user.userType)) {
      return sendUnauthorized(res, 'Insufficient permissions');
    }

    next();
  };
};

export default {
  authenticate,
  authorize
};