import { Request, Response } from 'express';
import { ResumeService } from '../services/resume.service';
import { sendSuccess, sendCreated, sendBadRequest } from '../utils/apiResponse';
import { asyncHandler } from '../utils/errorHandler';
import { AuthRequest } from '../types';

const resumeService = new ResumeService();

class ResumesController {
  getResumes = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    
    const resumes = await resumeService.getResumes(userId);
    return sendSuccess(res, resumes, 'Resumes retrieved');
  });

  getResume = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    
    const resume = await resumeService.getResumeById(userId, id);
    return sendSuccess(res, resume, 'Resume retrieved');
  });

  uploadResume = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    
    if (!req.file) {
      return sendBadRequest(res, 'No file uploaded');
    }

    const resumeData = {
      isDefault: req.body.isDefault === 'true'
    };
    
    const resume = await resumeService.uploadResume(userId, req.file, resumeData);
    return sendCreated(res, resume, 'Resume uploaded successfully');
  });

  updateResume = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    const updateData = req.body;
    
    const resume = await resumeService.updateResume(userId, id, updateData);
    return sendSuccess(res, resume, 'Resume updated');
  });

  deleteResume = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    
    await resumeService.deleteResume(userId, id);
    return sendSuccess(res, null, 'Resume deleted');
  });

  analyzeResume = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    const { jobDescription, requiredSkills } = req.body;
    
    const result = await resumeService.analyzeResume(userId, id, jobDescription, requiredSkills);
    return sendSuccess(res, result, 'Resume analysis completed');
  });

  setDefaultResume = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.userId;
    const { id } = req.params;
    
    const resume = await resumeService.setDefaultResume(userId, id);
    return sendSuccess(res, resume, 'Default resume updated');
  });
}

export const resumesController = new ResumesController();