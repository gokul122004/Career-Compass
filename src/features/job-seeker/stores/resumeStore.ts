import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Resume } from '@shared/types';

interface ResumeState {
  resumes: Resume[];
  isLoading: boolean;
  
  // Actions
  addResume: (resumeData: Omit<Resume, 'id' | 'createdAt'>) => void;
  updateResume: (id: string, updates: Partial<Resume>) => void;
  deleteResume: (id: string) => void;
  getResume: (id: string) => Resume | undefined;
  extractSkills: (text: string) => string[];
  analyzeCompatibility: (resumeId: string, jobDescription: string) => number;
  
  // Stats
  getStats: () => {
    total: number;
    avgScore: number;
    skillsFrequency: Record<string, number>;
  };
}

// Mock initial data
const initialResumes: Resume[] = [
  {
    id: '1',
    userId: '1',
    title: 'Software Engineer Resume v1',
    fileName: 'john_doe_resume_v1.pdf',
    fileUrl: '#',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Docker'],
    extractedText: 'Experienced Software Engineer with 5+ years in full-stack development...',
    compatibilityScore: 85,
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    userId: '1',
    title: 'Senior Developer Resume',
    fileName: 'john_doe_senior_dev.pdf',
    fileUrl: '#',
    skills: ['React', 'TypeScript', 'Python', 'MongoDB', 'Kubernetes', 'CI/CD'],
    extractedText: 'Senior Full Stack Developer with expertise in modern web technologies...',
    compatibilityScore: 92,
    createdAt: '2024-01-15',
  },
  {
    id: '3',
    userId: '1',
    title: 'Frontend Specialist',
    fileName: 'john_doe_frontend.pdf',
    fileUrl: '#',
    skills: ['React', 'Vue.js', 'Next.js', 'Tailwind CSS', 'GraphQL'],
    extractedText: 'Frontend specialist focused on creating responsive and accessible UIs...',
    compatibilityScore: 78,
    createdAt: '2024-01-20',
  },
];

const commonSkills = [
  'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Node.js', 'Python',
  'Java', 'C#', 'Go', 'Ruby', 'PHP', 'SQL', 'MongoDB', 'PostgreSQL', 'Redis',
  'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins', 'Git',
  'REST API', 'GraphQL', 'HTML', 'CSS', 'SASS', 'Tailwind CSS', 'Next.js',
  'Express.js', 'NestJS', 'Spring Boot', 'Django', 'Flask', 'React Native',
  'Flutter', 'Android', 'iOS', 'Swift', 'Kotlin', 'Machine Learning',
  'Data Science', 'DevOps', 'Agile', 'Scrum', 'TDD', 'CI/CD'
];

export const useResumeStore = create<ResumeState>()(
  persist(
    (set, get) => ({
      resumes: initialResumes,
      isLoading: false,
      
      addResume: (resumeData) => {
        const newResume: Resume = {
          ...resumeData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          resumes: [...state.resumes, newResume],
        }));
      },
      
      updateResume: (id, updates) => {
        set((state) => ({
          resumes: state.resumes.map((resume) =>
            resume.id === id ? { ...resume, ...updates } : resume
          ),
        }));
      },
      
      deleteResume: (id) => {
        set((state) => ({
          resumes: state.resumes.filter((resume) => resume.id !== id),
        }));
      },
      
      getResume: (id) => {
        return get().resumes.find((resume) => resume.id === id);
      },
      
      extractSkills: (text) => {
        const lowercaseText = text.toLowerCase();
        return commonSkills.filter(skill => 
          lowercaseText.includes(skill.toLowerCase())
        );
      },
      
      analyzeCompatibility: (resumeId, jobDescription) => {
        const resume = get().getResume(resumeId);
        if (!resume) return 0;
        
        const jobSkills = get().extractSkills(jobDescription);
        const matchingSkills = resume.skills.filter(skill => 
          jobSkills.includes(skill)
        );
        
        // Simple scoring: percentage of matching skills
        const score = jobSkills.length > 0 
          ? Math.round((matchingSkills.length / jobSkills.length) * 100)
          : 0;
        
        return Math.min(score, 100); // Cap at 100
      },
      
      getStats: () => {
        const resumes = get().resumes;
        const total = resumes.length;
        const avgScore = resumes.length > 0
          ? Math.round(resumes.reduce((sum, r) => sum + (r.compatibilityScore || 0), 0) / resumes.length)
          : 0;
        
        const skillsFrequency: Record<string, number> = {};
        resumes.forEach(resume => {
          resume.skills.forEach(skill => {
            skillsFrequency[skill] = (skillsFrequency[skill] || 0) + 1;
          });
        });
        
        return { total, avgScore, skillsFrequency };
      },
    }),
    {
      name: 'resume-storage',
    }
  )
);