import { Request, Response } from 'express';
import { JobService } from '../services/job.service';
import { sendSuccess, sendCreated } from '../utils/apiResponse';
import { asyncHandler } from '../utils/errorHandler';
import { AuthRequest } from '../types';

const jobService = new JobService();

class JobsController {
  // Job Applications (Job Seeker)
  getJobApplications = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { status, search, page = 1, limit = 10 } = req.query;
    
    const filters = { status: status as string, search: search as string };
    const applications = await jobService.getJobApplications(userId, filters);
    
    // Simple pagination
    const startIndex = (Number(page) - 1) * Number(limit);
    const endIndex = startIndex + Number(limit);
    const paginatedData = applications.slice(startIndex, endIndex);
    
    return sendSuccess(res, paginatedData, 'Job applications retrieved', {
      page: Number(page),
      limit: Number(limit),
      total: applications.length,
      totalPages: Math.ceil(applications.length / Number(limit))
    });
  });

  getJobApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    
    const application = await jobService.getJobApplicationById(userId, id);
    return sendSuccess(res, application, 'Job application retrieved');
  });

  createJobApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const applicationData = req.body;
    
    const application = await jobService.createJobApplication(userId, applicationData);
    return sendCreated(res, application, 'Job application created');
  });

  updateJobApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    const updateData = req.body;
    
    const application = await jobService.updateJobApplication(userId, id, updateData);
    return sendSuccess(res, application, 'Job application updated');
  });

  deleteJobApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    
    await jobService.deleteJobApplication(userId, id);
    return sendSuccess(res, null, 'Job application deleted');
  });

  // Job Posts (Job Creator)
  getJobPosts = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { status, page = 1, limit = 10 } = req.query;
    
    const filters = { status: status as string };
    const posts = await jobService.getJobPosts(userId, filters);
    
    // Simple pagination
    const startIndex = (Number(page) - 1) * Number(limit);
    const endIndex = startIndex + Number(limit);
    const paginatedData = posts.slice(startIndex, endIndex);
    
    return sendSuccess(res, paginatedData, 'Job posts retrieved', {
      page: Number(page),
      limit: Number(limit),
      total: posts.length,
      totalPages: Math.ceil(posts.length / Number(limit))
    });
  });

  getJobPost = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    
    const post = await jobService.getJobPostById(userId, id);
    return sendSuccess(res, post, 'Job post retrieved');
  });

  createJobPost = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const postData = req.body;
    
    const post = await jobService.createJobPost(userId, postData);
    return sendCreated(res, post, 'Job post created');
  });

  updateJobPost = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    const updateData = req.body;
    
    const post = await jobService.updateJobPost(userId, id, updateData);
    return sendSuccess(res, post, 'Job post updated');
  });

  deleteJobPost = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    
    await jobService.deleteJobPost(userId, id);
    return sendSuccess(res, null, 'Job post deleted');
  });

  // Stats
  getStats = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const userType = req.user!.userType;
    
    const stats = await jobService.getJobStats(userId, userType);
    return sendSuccess(res, stats, 'Statistics retrieved');
  });
}

export const jobsController = new JobsController();