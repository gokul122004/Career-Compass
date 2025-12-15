import mongoose, { Schema, Document } from 'mongoose';

export interface IJobApplication extends Document {
  userId: mongoose.Types.ObjectId;
  company: string;
  position: string;
  status: 'saved' | 'applied' | 'interview' | 'offer' | 'rejected';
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
  skills: string[];
  tags: string[];
}

const JobApplicationSchema = new Schema<IJobApplication>(
  {
    userId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },
    company: { 
      type: String, 
      required: true,
      trim: true 
    },
    position: { 
      type: String, 
      required: true,
      trim: true 
    },
    status: { 
      type: String, 
      enum: ['saved', 'applied', 'interview', 'offer', 'rejected'],
      default: 'saved'
    },
    jobUrl: { 
      type: String,
      trim: true 
    },
    salary: {
      min: { type: Number, default: 0 },
      max: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' }
    },
    location: { 
      type: String,
      trim: true 
    },
    description: { 
      type: String 
    },
    notes: { 
      type: String 
    },
    appliedDate: { 
      type: Date 
    },
    interviewDate: { 
      type: Date 
    },
    offerDate: { 
      type: Date 
    },
    rejectionDate: { 
      type: Date 
    },
    skills: [{ 
      type: String,
      trim: true 
    }],
    tags: [{ 
      type: String,
      trim: true 
    }]
  },
  { 
    timestamps: true 
  }
);

// Index for faster queries
JobApplicationSchema.index({ userId: 1, status: 1 });
JobApplicationSchema.index({ userId: 1, company: 1 });
JobApplicationSchema.index({ userId: 1, createdAt: -1 });

export const JobApplication = mongoose.model<IJobApplication>('JobApplication', JobApplicationSchema);