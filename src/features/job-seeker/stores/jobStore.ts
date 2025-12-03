import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { JobApplication, JobStatus } from '@shared/types';

interface JobState {
  jobs: JobApplication[];
  isLoading: boolean;
  
  // Actions
  addJob: (job: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateJob: (id: string, updates: Partial<JobApplication>) => void;
  deleteJob: (id: string) => void;
  getJob: (id: string) => JobApplication | undefined;
  getJobsByStatus: (status: JobStatus) => JobApplication[];
  getStats: () => {
    total: number;
    byStatus: Record<JobStatus, number>;
    recentCount: number;
  };
  
  // Filters
  filterByCompany: (query: string) => JobApplication[];
  filterByStatus: (status: JobStatus) => JobApplication[];
}

// Mock initial data
const initialJobs: JobApplication[] = [
  {
    id: '1',
    userId: '1',
    company: 'Google',
    position: 'Senior Software Engineer',
    jobUrl: 'https://careers.google.com',
    salary: '$180,000 - $250,000',
    location: 'Mountain View, CA',
    status: 'interview',
    appliedDate: '2024-01-15',
    notes: 'Technical interview scheduled for next week',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    userId: '1',
    company: 'Microsoft',
    position: 'Full Stack Developer',
    jobUrl: 'https://careers.microsoft.com',
    salary: '$150,000 - $200,000',
    location: 'Redmond, WA',
    status: 'applied',
    appliedDate: '2024-01-12',
    notes: 'Waiting for response',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-12',
  },
  {
    id: '3',
    userId: '1',
    company: 'Amazon',
    position: 'Frontend Engineer',
    jobUrl: 'https://amazon.jobs',
    salary: '$160,000 - $220,000',
    location: 'Seattle, WA',
    status: 'offer',
    appliedDate: '2024-01-05',
    notes: 'Offer received, negotiating',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-10',
  },
  {
    id: '4',
    userId: '1',
    company: 'Apple',
    position: 'iOS Developer',
    jobUrl: 'https://apple.com/jobs',
    salary: '$170,000 - $230,000',
    location: 'Cupertino, CA',
    status: 'rejected',
    appliedDate: '2024-01-03',
    notes: 'Did not pass the coding round',
    createdAt: '2023-12-28',
    updatedAt: '2024-01-08',
  },
  {
    id: '5',
    userId: '1',
    company: 'Netflix',
    position: 'Senior Frontend Engineer',
    jobUrl: 'https://jobs.netflix.com',
    salary: '$200,000 - $300,000',
    location: 'Los Gatos, CA',
    status: 'saved',
    appliedDate: undefined,
    notes: 'Need to update resume before applying',
    createdAt: '2024-01-14',
    updatedAt: '2024-01-14',
  },
  {
    id: '6',
    userId: '1',
    company: 'Meta',
    position: 'React Developer',
    jobUrl: 'https://meta.com/careers',
    salary: '$160,000 - $210,000',
    location: 'Menlo Park, CA',
    status: 'applied',
    appliedDate: '2024-01-16',
    notes: 'Application submitted',
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
];

export const useJobStore = create<JobState>()(
  persist(
    (set, get) => ({
      jobs: initialJobs,
      isLoading: false,
      
      addJob: (jobData) => {
        const newJob: JobApplication = {
          ...jobData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          jobs: [...state.jobs, newJob],
        }));
      },
      
      updateJob: (id, updates) => {
        set((state) => ({
          jobs: state.jobs.map((job) =>
            job.id === id
              ? { ...job, ...updates, updatedAt: new Date().toISOString() }
              : job
          ),
        }));
      },
      
      deleteJob: (id) => {
        set((state) => ({
          jobs: state.jobs.filter((job) => job.id !== id),
        }));
      },
      
      getJob: (id) => {
        return get().jobs.find((job) => job.id === id);
      },
      
      getJobsByStatus: (status) => {
        return get().jobs.filter((job) => job.status === status);
      },
      
      getStats: () => {
        const jobs = get().jobs;
        const byStatus = jobs.reduce(
          (acc, job) => {
            acc[job.status] = (acc[job.status] || 0) + 1;
            return acc;
          },
          {} as Record<JobStatus, number>
        );
        
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentCount = jobs.filter(
          (job) => new Date(job.createdAt) > thirtyDaysAgo
        ).length;
        
        return {
          total: jobs.length,
          byStatus,
          recentCount,
        };
      },
      
      filterByCompany: (query) => {
        return get().jobs.filter(
          (job) =>
            job.company.toLowerCase().includes(query.toLowerCase()) ||
            job.position.toLowerCase().includes(query.toLowerCase())
        );
      },
      
      filterByStatus: (status) => {
        return get().jobs.filter((job) => job.status === status);
      },
    }),
    {
      name: 'job-storage',
    }
  )
);