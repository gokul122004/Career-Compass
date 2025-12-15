import mongoose, { Schema, Document } from 'mongoose';

export interface IJobPost extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  company: string;
  department?: string;
  location: string;
  salary: {
    min: number;
    max: number;
    currency: string;
    isNegotiable: boolean;
  };
  jobType: 'full-time' | 'part-time' | 'contract' | 'internship' | 'remote';
  experienceLevel: 'entry' | 'mid' | 'senior' | 'executive';
  description: string;
  requirements: {
    skills: string[];
    experience: string;
    education: string;
    certifications?: string[];
  };
  benefits: string[];
  status: 'draft' | 'published' | 'closed';
  applicationDeadline?: Date;
  applicantsCount: number;
  shortlistedCount: number;
  hiredCount: number;
  views: number;
}

const JobPostSchema = new Schema<IJobPost>(
  {
    userId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },
    title: { 
      type: String, 
      required: true,
      trim: true 
    },
    company: { 
      type: String, 
      required: true,
      trim: true 
    },
    department: { 
      type: String,
      trim: true 
    },
    location: { 
      type: String, 
      required: true,
      trim: true 
    },
    salary: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      currency: { type: String, default: 'USD' },
      isNegotiable: { type: Boolean, default: false }
    },
    jobType: { 
      type: String, 
      enum: ['full-time', 'part-time', 'contract', 'internship', 'remote'],
      default: 'full-time'
    },
    experienceLevel: { 
      type: String, 
      enum: ['entry', 'mid', 'senior', 'executive'],
      default: 'mid'
    },
    description: { 
      type: String, 
      required: true 
    },
    requirements: {
      skills: [{ type: String, trim: true }],
      experience: { type: String, default: '' },
      education: { type: String, default: '' },
      certifications: [{ type: String, trim: true }]
    },
    benefits: [{ 
      type: String,
      trim: true 
    }],
    status: { 
      type: String, 
      enum: ['draft', 'published', 'closed'],
      default: 'draft'
    },
    applicationDeadline: { 
      type: Date 
    },
    applicantsCount: { 
      type: Number, 
      default: 0 
    },
    shortlistedCount: { 
      type: Number, 
      default: 0 
    },
    hiredCount: { 
      type: Number, 
      default: 0 
    },
    views: { 
      type: Number, 
      default: 0 
    }
  },
  { 
    timestamps: true 
  }
);

// Indexes for efficient querying
JobPostSchema.index({ userId: 1, status: 1 });
JobPostSchema.index({ status: 1, createdAt: -1 });
JobPostSchema.index({ location: 'text', title: 'text', company: 'text' });

export const JobPost = mongoose.model<IJobPost>('JobPost', JobPostSchema);