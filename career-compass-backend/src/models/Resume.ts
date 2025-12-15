import mongoose, { Schema, Document } from 'mongoose';

export interface IResume extends Document {
  userId: mongoose.Types.ObjectId;
  filename: string;
  originalName: string;
  filePath: string;
  fileSize: number;
  fileType: string;
  content: string;
  extractedData: {
    skills: string[];
    experience: Array<{
      title: string;
      company: string;
      duration: string;
      description: string;
    }>;
    education: Array<{
      degree: string;
      institution: string;
      year: string;
    }>;
    contact: {
      email?: string;
      phone?: string;
      location?: string;
    };
  };
  analysis: {
    compatibilityScore?: number;
    keywords?: string[];
    missingSkills?: string[];
    improvements?: string[];
    lastAnalyzed?: Date;
  };
  isDefault: boolean;
  version: number;
}

const ResumeSchema = new Schema<IResume>(
  {
    userId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },
    filename: { 
      type: String, 
      required: true 
    },
    originalName: { 
      type: String, 
      required: true 
    },
    filePath: { 
      type: String, 
      required: true 
    },
    fileSize: { 
      type: Number, 
      required: true 
    },
    fileType: { 
      type: String, 
      required: true 
    },
    content: { 
      type: String,
      default: ''
    },
    extractedData: {
      skills: [{ type: String }],
      experience: [{
        title: String,
        company: String,
        duration: String,
        description: String
      }],
      education: [{
        degree: String,
        institution: String,
        year: String
      }],
      contact: {
        email: String,
        phone: String,
        location: String
      }
    },
    analysis: {
      compatibilityScore: { type: Number, min: 0, max: 100 },
      keywords: [{ type: String }],
      missingSkills: [{ type: String }],
      improvements: [{ type: String }],
      lastAnalyzed: { type: Date }
    },
    isDefault: { 
      type: Boolean, 
      default: false 
    },
    version: { 
      type: Number, 
      default: 1 
    }
  },
  { 
    timestamps: true 
  }
);

// Remove the problematic pre hook entirely - handle default resume logic in service
// We'll handle the "only one default resume" logic in the service layer

export const Resume = mongoose.model<IResume>('Resume', ResumeSchema);