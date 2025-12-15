import { Request, Response } from 'express';
import { sendSuccess, sendCreated } from '../utils/apiResponse';
import { asyncHandler } from '../utils/errorHandler';
import { AuthRequest } from '../types';

// In-memory storage for applicants (temporary)
const applicants: any[] = [
  {
    _id: '1',
    jobPostId: '1',
    userId: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    status: 'new',
    matchScore: 85,
    scores: {
      skills: 90,
      experience: 80,
      education: 85,
      overall: 85
    },
    appliedDate: new Date('2024-01-10')
  },
  {
    _id: '2',
    jobPostId: '1',
    userId: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    status: 'shortlisted',
    matchScore: 92,
    scores: {
      skills: 95,
      experience: 90,
      education: 90,
      overall: 92
    },
    appliedDate: new Date('2024-01-12')
  }
];

class ApplicantsController {
  getApplicants = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { jobPostId } = req.params;
    const { status, minScore, maxScore } = req.query;
    
    let filteredApplicants = applicants.filter(app => 
      app.jobPostId === jobPostId
    );
    
    // Apply filters
    if (status) {
      filteredApplicants = filteredApplicants.filter(app => app.status === status);
    }
    
    if (minScore) {
      filteredApplicants = filteredApplicants.filter(app => app.matchScore >= Number(minScore));
    }
    
    if (maxScore) {
      filteredApplicants = filteredApplicants.filter(app => app.matchScore <= Number(maxScore));
    }
    
    return sendSuccess(res, filteredApplicants, 'Applicants retrieved');
  });

  getApplicant = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    
    const applicant = applicants.find(app => app._id === id);
    if (!applicant) {
      return sendSuccess(res, null, 'Applicant not found');
    }
    
    return sendSuccess(res, applicant, 'Applicant retrieved');
  });

  updateApplicantStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { status, notes, interviewSchedule } = req.body;
    
    const index = applicants.findIndex(app => app._id === id);
    if (index === -1) {
      return sendSuccess(res, null, 'Applicant not found');
    }
    
    applicants[index] = {
      ...applicants[index],
      status: status || applicants[index].status,
      notes: notes || applicants[index].notes,
      interviewSchedule: interviewSchedule || applicants[index].interviewSchedule
    };
    
    return sendSuccess(res, applicants[index], 'Applicant status updated');
  });

  deleteApplicant = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    
    const index = applicants.findIndex(app => app._id === id);
    if (index === -1) {
      return sendSuccess(res, null, 'Applicant not found');
    }
    
    const deleted = applicants.splice(index, 1);
    return sendSuccess(res, deleted[0], 'Applicant deleted');
  });
}

export const applicantsController = new ApplicantsController();