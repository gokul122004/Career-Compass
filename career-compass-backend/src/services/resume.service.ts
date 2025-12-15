import { Resume, IResume } from '../models/Resume';
import { AppError } from '../utils/errorHandler';

export class ResumeService {
  async getResumes(userId: string) {
    const resumes = await Resume.find({ userId })
      .sort({ isDefault: -1, createdAt: -1 })
      .lean();
    return resumes;
  }

  async getResumeById(userId: string, resumeId: string) {
    const resume = await Resume.findOne({
      _id: resumeId,
      userId
    });
    
    if (!resume) {
      throw new AppError('Resume not found', 404);
    }

    return resume;
  }

  async uploadResume(userId: string, file: any, data: any) {
    const newResume = new Resume({
      userId,
      filename: file.filename,
      originalName: file.originalname,
      filePath: file.path,
      fileSize: file.size,
      fileType: file.mimetype,
      content: '',
      extractedData: {
        skills: [],
        experience: [],
        education: [],
        contact: {}
      },
      analysis: {},
      isDefault: data.isDefault || false,
      version: 1
    });

    await newResume.save();
    return newResume;
  }

  async updateResume(userId: string, resumeId: string, data: any) {
    const resume = await Resume.findOneAndUpdate(
      { _id: resumeId, userId },
      { ...data, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!resume) {
      throw new AppError('Resume not found', 404);
    }

    return resume;
  }

  async deleteResume(userId: string, resumeId: string) {
    const resume = await Resume.findOneAndDelete({
      _id: resumeId,
      userId
    });

    if (!resume) {
      throw new AppError('Resume not found', 404);
    }

    // If deleted resume was default, set another as default
    if (resume.isDefault) {
      const otherResumes = await Resume.find({ userId });
      if (otherResumes.length > 0) {
        await Resume.findByIdAndUpdate(otherResumes[0]._id, { isDefault: true });
      }
    }

    return resume;
  }

  async analyzeResume(userId: string, resumeId: string, jobDescription?: string, requiredSkills?: string[]) {
    const resume = await this.getResumeById(userId, resumeId);
    
    // Mock analysis for now
    const analysis = {
      compatibilityScore: jobDescription ? 85 : Math.floor(Math.random() * 30) + 70,
      keywords: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'MongoDB'],
      missingSkills: requiredSkills || ['AWS', 'Docker', 'Kubernetes'],
      improvements: [
        'Add more quantifiable achievements',
        'Include specific project metrics',
        'Highlight leadership experience'
      ],
      suggestions: [
        'Tailor your resume for each job application',
        'Use action verbs to describe achievements',
        'Keep resume length to 1-2 pages'
      ],
      lastAnalyzed: new Date()
    };

    // Update resume with analysis
    const updatedResume = await Resume.findByIdAndUpdate(
      resumeId,
      { 
        $set: { 
          'analysis': analysis,
          updatedAt: new Date()
        } 
      },
      { new: true }
    );

    return { resume: updatedResume, analysis };
  }

  async setDefaultResume(userId: string, resumeId: string) {
    // First, set all user's resumes to not default
    await Resume.updateMany(
      { userId },
      { $set: { isDefault: false } }
    );

    // Then set the specified resume as default
    const resume = await Resume.findOneAndUpdate(
      { _id: resumeId, userId },
      { $set: { isDefault: true, updatedAt: new Date() } },
      { new: true }
    );

    if (!resume) {
      throw new AppError('Resume not found', 404);
    }

    return resume;
  }
}

export default ResumeService;