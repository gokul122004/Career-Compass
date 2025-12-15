export const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export const PORT = process.env.PORT || 5000;
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Database
export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/career-compass';

// File upload
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_FILE_TYPES = ['application/pdf'];
export const UPLOAD_PATH = 'uploads/resumes';

// Pagination
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;

// Demo credentials
export const DEMO_CREDENTIALS = {
  jobSeeker: {
    email: 'jobseeker@example.com',
    password: 'demo123',
    name: 'Demo Job Seeker',
    userType: 'jobSeeker' as const
  },
  jobCreator: {
    email: 'recruiter@example.com',
    password: 'demo123',
    name: 'Demo Recruiter',
    userType: 'jobCreator' as const
  }
};

// Status colors
export const STATUS_COLORS = {
  saved: 'blue',
  applied: 'yellow',
  interview: 'purple',
  offer: 'green',
  rejected: 'red',
  new: 'gray',
  reviewing: 'blue',
  shortlisted: 'green',
  interviewed: 'purple',
  hired: 'green',
  draft: 'gray',
  published: 'green',
  closed: 'red'
};

// Match score weights
export const MATCH_SCORE_WEIGHTS = {
  skills: 0.4,
  experience: 0.3,
  education: 0.2,
  other: 0.1
};

// AI Analysis constants
export const AI_ANALYSIS_CONFIG = {
  minMatchScore: 70,
  keywordWeight: 0.6,
  skillWeight: 0.3,
  experienceWeight: 0.1
};

export default {
  JWT_SECRET,
  JWT_EXPIRES_IN,
  PORT,
  NODE_ENV,
  FRONTEND_URL,
  MONGODB_URI,
  MAX_FILE_SIZE,
  ALLOWED_FILE_TYPES,
  UPLOAD_PATH,
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
  MAX_LIMIT,
  DEMO_CREDENTIALS,
  STATUS_COLORS,
  MATCH_SCORE_WEIGHTS,
  AI_ANALYSIS_CONFIG
};