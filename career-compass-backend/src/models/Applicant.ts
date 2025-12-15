import mongoose, { Schema, Document } from 'mongoose';

export interface IApplicant extends Document {
  jobPostId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  resumeId?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone?: string;
  coverLetter?: string;
  status: 'new' | 'reviewing' | 'shortlisted' | 'interviewed' | 'rejected' | 'hired';
  matchScore: number;
  scores: {
    skills: number;
    experience: number;
    education: number;
    overall: number;
  };
  notes?: string;
  interviewSchedule?: {
    date: Date;
    type: 'phone' | 'video' | 'in-person';
    interviewer?: string;
    feedback?: string;
  };
  appliedDate: Date;
}

const ApplicantSchema = new Schema<IApplicant>(
  {
    jobPostId: { 
      type: Schema.Types.ObjectId, 
      ref: 'JobPost', 
      required: true 
    },
    userId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },
    resumeId: { 
      type: Schema.Types.ObjectId, 
      ref: 'Resume' 
    },
    name: { 
      type: String, 
      required: true,
      trim: true 
    },
    email: { 
      type: String, 
      required: true,
      lowercase: true,
      trim: true 
    },
    phone: { 
      type: String,
      trim: true 
    },
    coverLetter: { 
      type: String 
    },
    status: { 
      type: String, 
      enum: ['new', 'reviewing', 'shortlisted', 'interviewed', 'rejected', 'hired'],
      default: 'new'
    },
    matchScore: { 
      type: Number, 
      min: 0, 
      max: 100,
      default: 0 
    },
    scores: {
      skills: { type: Number, min: 0, max: 100, default: 0 },
      experience: { type: Number, min: 0, max: 100, default: 0 },
      education: { type: Number, min: 0, max: 100, default: 0 },
      overall: { type: Number, min: 0, max: 100, default: 0 }
    },
    notes: { 
      type: String 
    },
    interviewSchedule: {
      date: { type: Date },
      type: { type: String, enum: ['phone', 'video', 'in-person'] },
      interviewer: { type: String },
      feedback: { type: String }
    },
    appliedDate: { 
      type: Date, 
      default: Date.now 
    }
  },
  { 
    timestamps: true 
  }
);

// Compound indexes for efficient queries
ApplicantSchema.index({ jobPostId: 1, status: 1 });
ApplicantSchema.index({ jobPostId: 1, matchScore: -1 });
ApplicantSchema.index({ userId: 1, jobPostId: 1 }, { unique: true });

export const Applicant = mongoose.model<IApplicant>('Applicant', ApplicantSchema);