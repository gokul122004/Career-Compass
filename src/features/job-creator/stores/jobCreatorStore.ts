import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { JobPost, JobPostStatus, Applicant, ApplicantStatus } from '@shared/types';

interface JobCreatorState {
  jobPosts: JobPost[];
  applicants: Applicant[];
  isLoading: boolean;
  
  // Job Posts Actions
  createJobPost: (jobData: Omit<JobPost, 'id' | 'creatorId' | 'applicantsCount' | 'createdAt' | 'updatedAt'>) => void;
  updateJobPost: (id: string, updates: Partial<JobPost>) => void;
  deleteJobPost: (id: string) => void;
  getJobPost: (id: string) => JobPost | undefined;
  getJobPostsByStatus: (status: JobPostStatus) => JobPost[];
  
  // Applicants Actions
  addApplicant: (applicantData: Omit<Applicant, 'id' | 'appliedDate'>) => void;
  updateApplicant: (id: string, updates: Partial<Applicant>) => void;
  deleteApplicant: (id: string) => void;
  getApplicantsByJob: (jobPostId: string) => Applicant[];
  getApplicantsByStatus: (status: ApplicantStatus) => Applicant[];
  
  // AI Matching
  calculateMatchScore: (applicant: Applicant, jobPost: JobPost) => number;
  autoShortlistApplicants: (jobPostId: string, threshold?: number) => void;
  
  // Stats
  getStats: () => {
    totalJobPosts: number;
    activeJobPosts: number;
    totalApplicants: number;
    hiredApplicants: number;
    avgTimeToHire: number;
  };
  
  getJobPostStats: (jobPostId: string) => {
    totalApplicants: number;
    newApplicants: number;
    shortlisted: number;
    interviewed: number;
    hired: number;
    avgMatchScore: number;
  };
}

// Mock initial job posts
const initialJobPosts: JobPost[] = [
  {
    id: '1',
    creatorId: '2',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    department: 'Engineering',
    location: 'San Francisco, CA',
    salaryRange: {
      min: 150000,
      max: 200000,
      currency: 'USD',
    },
    description: 'We are looking for an experienced Senior Frontend Developer to join our team...',
    requirements: {
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GraphQL'],
      experience: 5,
      education: 'Bachelor\'s in Computer Science or equivalent',
    },
    status: 'published',
    applicantsCount: 8,
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    creatorId: '2',
    title: 'Full Stack Engineer',
    company: 'TechCorp Inc.',
    department: 'Engineering',
    location: 'Remote',
    salaryRange: {
      min: 120000,
      max: 160000,
      currency: 'USD',
    },
    description: 'Join our team as a Full Stack Engineer working on exciting projects...',
    requirements: {
      skills: ['Node.js', 'React', 'MongoDB', 'AWS', 'Docker'],
      experience: 3,
      education: 'Bachelor\'s degree preferred',
    },
    status: 'published',
    applicantsCount: 12,
    createdAt: '2024-01-12',
    updatedAt: '2024-01-18',
  },
  {
    id: '3',
    creatorId: '2',
    title: 'UX/UI Designer',
    company: 'TechCorp Inc.',
    department: 'Design',
    location: 'New York, NY',
    salaryRange: {
      min: 90000,
      max: 130000,
      currency: 'USD',
    },
    description: 'Creative UX/UI Designer needed to design beautiful user interfaces...',
    requirements: {
      skills: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping'],
      experience: 4,
      education: 'Design-related degree',
    },
    status: 'draft',
    applicantsCount: 0,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: '4',
    creatorId: '2',
    title: 'DevOps Engineer',
    company: 'TechCorp Inc.',
    department: 'Engineering',
    location: 'Austin, TX',
    salaryRange: {
      min: 130000,
      max: 170000,
      currency: 'USD',
    },
    description: 'DevOps Engineer to manage our cloud infrastructure and CI/CD pipelines...',
    requirements: {
      skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'CI/CD'],
      experience: 4,
      education: 'Computer Science or related field',
    },
    status: 'closed',
    applicantsCount: 5,
    createdAt: '2023-12-20',
    updatedAt: '2024-01-10',
  },
];

// Mock initial applicants
const initialApplicants: Applicant[] = [
  {
    id: '1',
    jobPostId: '1',
    name: 'John Smith',
    email: 'john.smith@example.com',
    resumeUrl: '#',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GraphQL', 'Node.js'],
    experience: 6,
    education: 'MSc Computer Science',
    status: 'shortlisted',
    matchScore: 92,
    notes: 'Excellent portfolio, strong React experience',
    appliedDate: '2024-01-14',
  },
  {
    id: '2',
    jobPostId: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    resumeUrl: '#',
    skills: ['React', 'JavaScript', 'CSS', 'HTML', 'Redux'],
    experience: 4,
    education: 'BSc Software Engineering',
    status: 'reviewing',
    matchScore: 78,
    notes: 'Good fundamentals, needs more TypeScript experience',
    appliedDate: '2024-01-16',
  },
  {
    id: '3',
    jobPostId: '2',
    name: 'Mike Chen',
    email: 'mike.chen@example.com',
    resumeUrl: '#',
    skills: ['Node.js', 'Express', 'MongoDB', 'React', 'AWS'],
    experience: 3,
    education: 'BSc Computer Science',
    status: 'interviewed',
    matchScore: 85,
    notes: 'Technical interview went well',
    appliedDate: '2024-01-13',
  },
  {
    id: '4',
    jobPostId: '2',
    name: 'Emma Wilson',
    email: 'emma.w@example.com',
    resumeUrl: '#',
    skills: ['Python', 'Django', 'PostgreSQL', 'React', 'Docker'],
    experience: 5,
    education: 'MSc Computer Science',
    status: 'hired',
    matchScore: 88,
    notes: 'Accepted offer, starting next month',
    appliedDate: '2024-01-10',
  },
  {
    id: '5',
    jobPostId: '4',
    name: 'David Kim',
    email: 'david.kim@example.com',
    resumeUrl: '#',
    skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'Python'],
    experience: 5,
    education: 'BSc Computer Engineering',
    status: 'rejected',
    matchScore: 65,
    notes: 'Not enough Kubernetes experience',
    appliedDate: '2024-01-05',
  },
  {
    id: '6',
    jobPostId: '1',
    name: 'Lisa Rodriguez',
    email: 'lisa.r@example.com',
    resumeUrl: '#',
    skills: ['React', 'TypeScript', 'Vue.js', 'SASS', 'Jest'],
    experience: 7,
    education: 'BSc Computer Science',
    status: 'new',
    matchScore: 90,
    appliedDate: '2024-01-18',
  },
];

export const useJobCreatorStore = create<JobCreatorState>()(
  persist(
    (set, get) => ({
      jobPosts: initialJobPosts,
      applicants: initialApplicants,
      isLoading: false,
      
      // Job Posts Actions
      createJobPost: (jobData) => {
        const newJobPost: JobPost = {
          ...jobData,
          id: Date.now().toString(),
          creatorId: '2', // From auth in real app
          applicantsCount: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          jobPosts: [...state.jobPosts, newJobPost],
        }));
      },
      
      updateJobPost: (id, updates) => {
        set((state) => ({
          jobPosts: state.jobPosts.map((job) =>
            job.id === id
              ? { ...job, ...updates, updatedAt: new Date().toISOString() }
              : job
          ),
        }));
      },
      
      deleteJobPost: (id) => {
        set((state) => ({
          jobPosts: state.jobPosts.filter((job) => job.id !== id),
          applicants: state.applicants.filter((applicant) => applicant.jobPostId !== id),
        }));
      },
      
      getJobPost: (id) => {
        return get().jobPosts.find((job) => job.id === id);
      },
      
      getJobPostsByStatus: (status) => {
        return get().jobPosts.filter((job) => job.status === status);
      },
      
      // Applicants Actions
      addApplicant: (applicantData) => {
        const newApplicant: Applicant = {
          ...applicantData,
          id: Date.now().toString(),
          appliedDate: new Date().toISOString().split('T')[0],
        };
        
        set((state) => ({
          applicants: [...state.applicants, newApplicant],
          jobPosts: state.jobPosts.map((job) =>
            job.id === applicantData.jobPostId
              ? { ...job, applicantsCount: job.applicantsCount + 1 }
              : job
          ),
        }));
      },
      
      updateApplicant: (id, updates) => {
        set((state) => ({
          applicants: state.applicants.map((applicant) =>
            applicant.id === id ? { ...applicant, ...updates } : applicant
          ),
        }));
      },
      
      deleteApplicant: (id) => {
        set((state) => ({
          applicants: state.applicants.filter((applicant) => applicant.id !== id),
        }));
      },
      
      getApplicantsByJob: (jobPostId) => {
        return get().applicants.filter((applicant) => applicant.jobPostId === jobPostId);
      },
      
      getApplicantsByStatus: (status) => {
        return get().applicants.filter((applicant) => applicant.status === status);
      },
      
      // AI Matching
      calculateMatchScore: (applicant, jobPost) => {
        const jobSkills = jobPost.requirements.skills;
        const applicantSkills = applicant.skills;
        
        // Calculate skill match (40% weight)
        const matchingSkills = applicantSkills.filter(skill => 
          jobSkills.includes(skill)
        );
        const skillMatch = (matchingSkills.length / jobSkills.length) * 40;
        
        // Calculate experience match (40% weight)
        const expMatch = Math.min((applicant.experience / jobPost.requirements.experience) * 40, 40);
        
        // Education match (20% weight) - simplified
        const educationMatch = 20; // Assume all have required education for demo
        
        const totalScore = skillMatch + expMatch + educationMatch;
        return Math.round(Math.min(totalScore, 100));
      },
      
      autoShortlistApplicants: (jobPostId, threshold = 80) => {
        const { applicants, getJobPost } = get();
        const jobPost = getJobPost(jobPostId);
        
        if (!jobPost) return;
        
        const jobApplicants = applicants.filter(applicant => 
          applicant.jobPostId === jobPostId && applicant.status === 'new'
        );
        
        jobApplicants.forEach(applicant => {
          const matchScore = get().calculateMatchScore(applicant, jobPost);
          if (matchScore >= threshold) {
            get().updateApplicant(applicant.id, { 
              status: 'shortlisted',
              matchScore 
            });
          }
        });
      },
      
      // Stats
      getStats: () => {
        const { jobPosts, applicants } = get();
        
        const totalJobPosts = jobPosts.length;
        const activeJobPosts = jobPosts.filter(job => job.status === 'published').length;
        const totalApplicants = applicants.length;
        const hiredApplicants = applicants.filter(app => app.status === 'hired').length;
        
        // Mock average time to hire (in days)
        const avgTimeToHire = 18;
        
        return {
          totalJobPosts,
          activeJobPosts,
          totalApplicants,
          hiredApplicants,
          avgTimeToHire,
        };
      },
      
      getJobPostStats: (jobPostId) => {
        const jobApplicants = get().getApplicantsByJob(jobPostId);
        
        const totalApplicants = jobApplicants.length;
        const newApplicants = jobApplicants.filter(app => app.status === 'new').length;
        const shortlisted = jobApplicants.filter(app => app.status === 'shortlisted').length;
        const interviewed = jobApplicants.filter(app => app.status === 'interviewed').length;
        const hired = jobApplicants.filter(app => app.status === 'hired').length;
        
        const avgMatchScore = jobApplicants.length > 0
          ? Math.round(jobApplicants.reduce((sum, app) => sum + app.matchScore, 0) / jobApplicants.length)
          : 0;
        
        return {
          totalApplicants,
          newApplicants,
          shortlisted,
          interviewed,
          hired,
          avgMatchScore,
        };
      },
    }),
    {
      name: 'job-creator-storage',
    }
  )
);