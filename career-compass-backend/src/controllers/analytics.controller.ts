import { Request, Response } from 'express';
import { AnalyticsService } from '../services/analytics.service';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/errorHandler';
import { AuthRequest } from '../types';

const analyticsService = new AnalyticsService();

class AnalyticsController {
  getAnalytics = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const userType = req.user!.userType;
    const { startDate, endDate } = req.query;
    
    const dateRange = startDate && endDate 
      ? { startDate: new Date(startDate as string), endDate: new Date(endDate as string) }
      : undefined;

    let analytics;
    if (userType === 'jobSeeker') {
      analytics = analyticsService.getJobSeekerAnalytics(userId, dateRange);
    } else {
      analytics = analyticsService.getJobCreatorAnalytics(userId, dateRange);
    }

    return sendSuccess(res, analytics, 'Analytics retrieved');
  });

  getQuizAnalytics = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    
    const analytics = analyticsService.getQuizAnalytics(userId);
    return sendSuccess(res, analytics, 'Quiz analytics retrieved');
  });
}

export const analyticsController = new AnalyticsController();