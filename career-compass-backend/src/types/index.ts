import { Request } from 'express';
import { IUser } from '../models/User';
import { IJobApplication } from '../models/JobApplication';
import { IJobPost } from '../models/JobPost';
import { IResume } from '../models/Resume';
import { IApplicant } from '../models/Applicant';

// Create a clean User type without Mongoose methods for responses
export interface CleanUser {
  _id: string;
  email: string;
  name: string;
  userType: 'jobSeeker' | 'jobCreator';
  profile?: {
    title?: string;
    location?: string;
    phone?: string;
    avatar?: string;
    bio?: string;
  };
  settings?: {
    notifications: boolean;
    theme: 'light' | 'dark';
    emailNotifications: boolean;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
  userType: 'jobSeeker' | 'jobCreator';
}

export interface RegisterRequest extends LoginRequest {
  name: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: CleanUser;
  };
  error?: string;
}

// Keep UserResponse as an alias for CleanUser
export type UserResponse = CleanUser;

// Job Application types
export interface CreateJobApplicationRequest {
  company: string;
  position: string;
  status?: 'saved' | 'applied' | 'interview' | 'offer' | 'rejected';
  jobUrl?: string;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  location?: string;
  description?: string;
  notes?: string;
  appliedDate?: Date;
  interviewDate?: Date;
  offerDate?: Date;
  rejectionDate?: Date;
  skills?: string[];
  tags?: string[];
}

export interface UpdateJobApplicationRequest extends Partial<CreateJobApplicationRequest> {
  status?: 'saved' | 'applied' | 'interview' | 'offer' | 'rejected';
}

// Resume types
export interface UploadResumeRequest {
  isDefault?: boolean;
}

export interface AnalyzeResumeRequest {
  jobDescription?: string;
  requiredSkills?: string[];
}

// Job Post types
export interface CreateJobPostRequest {
  title: string;
  company: string;
  department?: string;
  location: string;
  salary: {
    min: number;
    max: number;
    currency?: string;
    isNegotiable?: boolean;
  };
  jobType?: 'full-time' | 'part-time' | 'contract' | 'internship' | 'remote';
  experienceLevel?: 'entry' | 'mid' | 'senior' | 'executive';
  description: string;
  requirements: {
    skills: string[];
    experience: string;
    education: string;
    certifications?: string[];
  };
  benefits?: string[];
  status?: 'draft' | 'published' | 'closed';
  applicationDeadline?: Date;
}

// Applicant types
export interface ApplyForJobRequest {
  resumeId?: string;
  coverLetter?: string;
  phone?: string;
}

export interface UpdateApplicantStatusRequest {
  status: 'new' | 'reviewing' | 'shortlisted' | 'interviewed' | 'rejected' | 'hired';
  notes?: string;
  interviewSchedule?: {
    date: Date;
    type: 'phone' | 'video' | 'in-person';
    interviewer?: string;
  };
}

// Analytics types
export interface DateRange {
  startDate: Date;
  endDate: Date;
}

export interface AnalyticsFilters {
  dateRange?: DateRange;
  status?: string;
  jobType?: string;
  experienceLevel?: string;
}

// Custom Request type with user
export interface AuthRequest extends Request {
  user?: {
    userId: string;
    userType: 'jobSeeker' | 'jobCreator';
    email: string;
    name?: string;
  };
}

// API Response type
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Export all Mongoose interfaces
export type {
  IUser,
  IJobApplication,
  IJobPost,
  IResume,
  IApplicant
};