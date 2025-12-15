import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { sendSuccess, sendCreated, sendBadRequest } from '../utils/apiResponse';
import { asyncHandler } from '../utils/errorHandler';
import { AuthRequest, LoginRequest, RegisterRequest } from '../types';

const authService = new AuthService();

class AuthController {
  register = asyncHandler(async (req: Request, res: Response) => {
    const userData: RegisterRequest = req.body;
    
    const result = await authService.register(userData);
    return sendCreated(res, result, 'User registered successfully');
  });

  login = asyncHandler(async (req: Request, res: Response) => {
    const loginData: LoginRequest = req.body;
    
    const result = await authService.login(loginData);
    return sendSuccess(res, result, 'Login successful');
  });

  getProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    
    const user = await authService.getCurrentUser(userId);
    return sendSuccess(res, user, 'Profile retrieved successfully');
  });

  updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const profileData = req.body;
    
    const updatedUser = await authService.updateProfile(userId, profileData);
    return sendSuccess(res, updatedUser, 'Profile updated successfully');
  });

  demoLogin = asyncHandler(async (req: Request, res: Response) => {
    const { userType } = req.params;
    
    if (!['jobseeker', 'jobcreator'].includes(userType.toLowerCase())) {
      return sendBadRequest(res, 'Invalid user type');
    }

    const userTypeEnum = userType.toLowerCase() === 'jobseeker' 
      ? 'jobSeeker' as const
      : 'jobCreator' as const;

    const result = await authService.demoLogin(userTypeEnum);
    return sendSuccess(res, result, 'Demo login successful');
  });
}

export const authController = new AuthController();