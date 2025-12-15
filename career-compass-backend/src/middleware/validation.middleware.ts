import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { sendBadRequest } from '../utils/apiResponse';

// Validation schemas
export const authSchemas = {
  login: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': 'Password must be at least 6 characters long',
      'any.required': 'Password is required'
    }),
    userType: Joi.string().valid('jobSeeker', 'jobCreator').required().messages({
      'any.only': 'User type must be either jobSeeker or jobCreator',
      'any.required': 'User type is required'
    })
  }),

  register: Joi.object({
    name: Joi.string().min(2).max(50).required().messages({
      'string.min': 'Name must be at least 2 characters long',
      'string.max': 'Name cannot exceed 50 characters',
      'any.required': 'Name is required'
    }),
    email: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': 'Password must be at least 6 characters long',
      'any.required': 'Password is required'
    }),
    userType: Joi.string().valid('jobSeeker', 'jobCreator').required().messages({
      'any.only': 'User type must be either jobSeeker or jobCreator',
      'any.required': 'User type is required'
    })
  })
};

export const jobApplicationSchemas = {
  create: Joi.object({
    company: Joi.string().required().messages({
      'any.required': 'Company name is required'
    }),
    position: Joi.string().required().messages({
      'any.required': 'Position title is required'
    }),
    status: Joi.string().valid('saved', 'applied', 'interview', 'offer', 'rejected').messages({
      'any.only': 'Status must be one of: saved, applied, interview, offer, rejected'
    }),
    jobUrl: Joi.string().uri().messages({
      'string.uri': 'Please provide a valid URL'
    }),
    salary: Joi.object({
      min: Joi.number().min(0).messages({
        'number.min': 'Minimum salary cannot be negative'
      }),
      max: Joi.number().min(0).messages({
        'number.min': 'Maximum salary cannot be negative'
      }),
      currency: Joi.string().default('USD')
    }),
    location: Joi.string(),
    description: Joi.string(),
    notes: Joi.string(),
    appliedDate: Joi.date().iso().messages({
      'date.base': 'Applied date must be a valid date',
      'date.format': 'Applied date must be in ISO format (YYYY-MM-DD)'
    }),
    interviewDate: Joi.date().iso().messages({
      'date.base': 'Interview date must be a valid date',
      'date.format': 'Interview date must be in ISO format (YYYY-MM-DD)'
    }),
    offerDate: Joi.date().iso().messages({
      'date.base': 'Offer date must be a valid date',
      'date.format': 'Offer date must be in ISO format (YYYY-MM-DD)'
    }),
    rejectionDate: Joi.date().iso().messages({
      'date.base': 'Rejection date must be a valid date',
      'date.format': 'Rejection date must be in ISO format (YYYY-MM-DD)'
    }),
    skills: Joi.array().items(Joi.string()),
    tags: Joi.array().items(Joi.string())
  }),

  update: Joi.object({
    company: Joi.string(),
    position: Joi.string(),
    status: Joi.string().valid('saved', 'applied', 'interview', 'offer', 'rejected').messages({
      'any.only': 'Status must be one of: saved, applied, interview, offer, rejected'
    }),
    jobUrl: Joi.string().uri().messages({
      'string.uri': 'Please provide a valid URL'
    }),
    salary: Joi.object({
      min: Joi.number().min(0),
      max: Joi.number().min(0),
      currency: Joi.string()
    }),
    location: Joi.string(),
    description: Joi.string(),
    notes: Joi.string(),
    appliedDate: Joi.date().iso(),
    interviewDate: Joi.date().iso(),
    offerDate: Joi.date().iso(),
    rejectionDate: Joi.date().iso(),
    skills: Joi.array().items(Joi.string()),
    tags: Joi.array().items(Joi.string())
  }).min(1).messages({
    'object.min': 'At least one field must be provided for update'
  })
};

export const jobPostSchemas = {
  create: Joi.object({
    title: Joi.string().required().messages({
      'any.required': 'Job title is required'
    }),
    company: Joi.string().required().messages({
      'any.required': 'Company name is required'
    }),
    department: Joi.string(),
    location: Joi.string().required().messages({
      'any.required': 'Location is required'
    }),
    salary: Joi.object({
      min: Joi.number().required().min(0).messages({
        'any.required': 'Minimum salary is required',
        'number.min': 'Minimum salary cannot be negative'
      }),
      max: Joi.number().required().min(0).messages({
        'any.required': 'Maximum salary is required',
        'number.min': 'Maximum salary cannot be negative'
      }),
      currency: Joi.string().default('USD'),
      isNegotiable: Joi.boolean().default(false)
    }).required().messages({
      'any.required': 'Salary information is required'
    }),
    jobType: Joi.string().valid('full-time', 'part-time', 'contract', 'internship', 'remote').messages({
      'any.only': 'Job type must be one of: full-time, part-time, contract, internship, remote'
    }),
    experienceLevel: Joi.string().valid('entry', 'mid', 'senior', 'executive').messages({
      'any.only': 'Experience level must be one of: entry, mid, senior, executive'
    }),
    description: Joi.string().required().messages({
      'any.required': 'Job description is required'
    }),
    requirements: Joi.object({
      skills: Joi.array().items(Joi.string()).required().messages({
        'any.required': 'Skills are required'
      }),
      experience: Joi.string().required().messages({
        'any.required': 'Experience requirement is required'
      }),
      education: Joi.string().required().messages({
        'any.required': 'Education requirement is required'
      }),
      certifications: Joi.array().items(Joi.string())
    }).required().messages({
      'any.required': 'Requirements are required'
    }),
    benefits: Joi.array().items(Joi.string()),
    status: Joi.string().valid('draft', 'published', 'closed').messages({
      'any.only': 'Status must be one of: draft, published, closed'
    }),
    applicationDeadline: Joi.date().iso().min('now').messages({
      'date.base': 'Application deadline must be a valid date',
      'date.format': 'Application deadline must be in ISO format (YYYY-MM-DD)',
      'date.min': 'Application deadline must be in the future'
    })
  }),

  update: Joi.object({
    title: Joi.string(),
    company: Joi.string(),
    department: Joi.string(),
    location: Joi.string(),
    salary: Joi.object({
      min: Joi.number().min(0),
      max: Joi.number().min(0),
      currency: Joi.string(),
      isNegotiable: Joi.boolean()
    }),
    jobType: Joi.string().valid('full-time', 'part-time', 'contract', 'internship', 'remote'),
    experienceLevel: Joi.string().valid('entry', 'mid', 'senior', 'executive'),
    description: Joi.string(),
    requirements: Joi.object({
      skills: Joi.array().items(Joi.string()),
      experience: Joi.string(),
      education: Joi.string(),
      certifications: Joi.array().items(Joi.string())
    }),
    benefits: Joi.array().items(Joi.string()),
    status: Joi.string().valid('draft', 'published', 'closed'),
    applicationDeadline: Joi.date().iso()
  }).min(1)
};

export const resumeSchemas = {
  upload: Joi.object({
    isDefault: Joi.boolean()
  }),

  analyze: Joi.object({
    jobDescription: Joi.string(),
    requiredSkills: Joi.array().items(Joi.string())
  })
};

export const applicantSchemas = {
  updateStatus: Joi.object({
    status: Joi.string().valid('new', 'reviewing', 'shortlisted', 'interviewed', 'rejected', 'hired').required().messages({
      'any.only': 'Status must be one of: new, reviewing, shortlisted, interviewed, rejected, hired',
      'any.required': 'Status is required'
    }),
    notes: Joi.string(),
    interviewSchedule: Joi.object({
      date: Joi.date().iso().required().messages({
        'any.required': 'Interview date is required',
        'date.base': 'Interview date must be a valid date'
      }),
      type: Joi.string().valid('phone', 'video', 'in-person').required().messages({
        'any.only': 'Interview type must be one of: phone, video, in-person',
        'any.required': 'Interview type is required'
      }),
      interviewer: Joi.string(),
      feedback: Joi.string()
    })
  })
};

// Validation middleware
export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body, { 
      abortEarly: false,
      stripUnknown: true
    });
    
    if (error) {
      const errors = error.details.map(detail => detail.message);
      return sendBadRequest(res, 'Validation failed', errors.join(', '));
    }
    
    // Replace req.body with the validated value
    req.body = value;
    next();
  };
};

// File upload validation
export const validateFileUpload = (req: Request, res: Response, next: NextFunction) => {
  if (!req.file) {
    return sendBadRequest(res, 'No file uploaded');
  }

  const allowedTypes = ['application/pdf'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!allowedTypes.includes(req.file.mimetype)) {
    return sendBadRequest(res, 'Only PDF files are allowed');
  }

  if (req.file.size > maxSize) {
    return sendBadRequest(res, 'File size must be less than 5MB');
  }

  next();
};

// Query parameter validation
export const validateQuery = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.query, { 
      abortEarly: false,
      stripUnknown: true
    });
    
    if (error) {
      const errors = error.details.map(detail => detail.message);
      return sendBadRequest(res, 'Invalid query parameters', errors.join(', '));
    }
    
    req.query = value;
    next();
  };
};

// URL parameter validation
export const validateParams = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.params, { 
      abortEarly: false,
      stripUnknown: true
    });
    
    if (error) {
      const errors = error.details.map(detail => detail.message);
      return sendBadRequest(res, 'Invalid URL parameters', errors.join(', '));
    }
    
    req.params = value;
    next();
  };
};

// Common query schemas
export const querySchemas = {
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    search: Joi.string(),
    sortBy: Joi.string(),
    sortOrder: Joi.string().valid('asc', 'desc')
  }),

  jobApplicationsFilter: Joi.object({
    status: Joi.string().valid('saved', 'applied', 'interview', 'offer', 'rejected'),
    search: Joi.string(),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
  }),

  jobPostsFilter: Joi.object({
    status: Joi.string().valid('draft', 'published', 'closed'),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
  }),

  analyticsFilter: Joi.object({
    startDate: Joi.date().iso(),
    endDate: Joi.date().iso().min(Joi.ref('startDate')),
    period: Joi.string().valid('day', 'week', 'month', 'year')
  })
};

// Export all schemas and validators
export default {
  authSchemas,
  jobApplicationSchemas,
  jobPostSchemas,
  resumeSchemas,
  applicantSchemas,
  querySchemas,
  validate,
  validateFileUpload,
  validateQuery,
  validateParams
};