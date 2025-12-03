// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'job-seeker' | 'job-creator';
  avatar?: string;
}

export interface Profile {
  userId: string;
  title?: string;
  location?: string;
  bio?: string;
  skills: string[];
  experience?: number;
  education?: string;
}

// Job Application types
export type JobStatus = 'saved' | 'applied' | 'interview' | 'offer' | 'rejected';

export interface JobApplication {
  id: string;
  userId: string;
  company: string;
  position: string;
  jobUrl?: string;
  salary?: string;
  location?: string;
  status: JobStatus;
  appliedDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Resume types
export interface Resume {
  id: string;
  userId: string;
  title: string;
  fileName: string;
  fileUrl: string;
  skills: string[];
  extractedText?: string;
  compatibilityScore?: number;
  createdAt: string;
}

// Job Post types
export type JobPostStatus = 'draft' | 'published' | 'closed';

export interface JobPost {
  id: string;
  creatorId: string;
  title: string;
  company: string;
  department?: string;
  location: string;
  salaryRange?: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: {
    skills: string[];
    experience: number;
    education: string;
  };
  status: JobPostStatus;
  applicantsCount: number;
  createdAt: string;
  updatedAt: string;
}

// Applicant types
export type ApplicantStatus = 'new' | 'reviewing' | 'shortlisted' | 'rejected' | 'interviewed' | 'hired';

export interface Applicant {
  id: string;
  jobPostId: string;
  name: string;
  email: string;
  resumeUrl: string;
  skills: string[];
  experience: number;
  education: string;
  status: ApplicantStatus;
  matchScore: number;
  notes?: string;
  appliedDate: string;
}

// Quiz types
export type QuestionType = 'mcq' | 'true_false' | 'coding';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit?: number;
  createdAt: string;
}

// Analytics types
export interface AnalyticsData {
  monthlyApplications: { month: string; count: number }[];
  statusDistribution: { status: JobStatus; count: number }[];
  topCompanies: { company: string; count: number }[];
  skillFrequency: { skill: string; count: number }[];
}