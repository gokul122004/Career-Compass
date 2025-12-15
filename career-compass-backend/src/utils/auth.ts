import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IUser } from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET as string || 'career-compass-secret-key-2024';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

// FIXED: Changed user.role to user.userType
export const generateToken = (user: Omit<IUser, 'password'>): string => {
  return jwt.sign(
    { 
      id: user._id.toString(),  // Also changed to .toString() for ObjectId
      email: user.email, 
      userType: user.userType,  // CHANGED: user.userType instead of user.role
      name: user.name 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyToken = (token: string): any => {
  return jwt.verify(token, JWT_SECRET);
};

export const apiResponse = (success: boolean, message: string, data?: any, error?: string) => {
  return {
    success,
    message,
    data,
    error,
  };
};