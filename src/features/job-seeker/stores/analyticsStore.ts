import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AnalyticsData, JobStatus } from '@shared/types';
import { useJobStore } from './jobStore';
import { useResumeStore } from './resumeStore';

interface AnalyticsState {
  isLoading: boolean;
  
  getMonthlyApplications: (months?: number) => { month: string; count: number }[];
  getStatusDistribution: () => { status: JobStatus; count: number }[];
  getTopCompanies: (limit?: number) => { company: string; count: number }[];
  getSkillFrequency: (limit?: number) => { skill: string; count: number }[];
  getSuccessRate: () => number;
  getTrendInsights: () => {
    positiveTrends: string[];
    recommendations: string[];
    areasForImprovement: string[];
  };
  getAIInsights: () => {
    overallScore: number;
    applicationRate: number;
    interviewConversion: number;
    offerRate: number;
  };
}

export const useAnalyticsStore = create<AnalyticsState>()(
  persist(
    (set, get) => ({
      isLoading: false,
      
      getMonthlyApplications: (months = 6) => {
        const { jobs } = useJobStore.getState();
        
        const monthlyData: { [key: string]: number } = {};
        const now = new Date();
        
        // Initialize last 6 months
        for (let i = months - 1; i >= 0; i--) {
          const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
          const monthKey = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
          monthlyData[monthKey] = 0;
        }
        
        // Count applications per month
        jobs.forEach(job => {
          const appliedDate = new Date(job.createdAt);
          const monthKey = appliedDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
          
          if (monthlyData[monthKey] !== undefined) {
            monthlyData[monthKey]++;
          }
        });
        
        return Object.entries(monthlyData).map(([month, count]) => ({
          month,
          count,
        }));
      },
      
      getStatusDistribution: () => {
        const { jobs } = useJobStore.getState();
        
        const statusCounts: Record<JobStatus, number> = {
          saved: 0,
          applied: 0,
          interview: 0,
          offer: 0,
          rejected: 0,
        };
        
        jobs.forEach(job => {
          statusCounts[job.status]++;
        });
        
        return Object.entries(statusCounts).map(([status, count]) => ({
          status: status as JobStatus,
          count,
        })).filter(item => item.count > 0);
      },
      
      getTopCompanies: (limit = 5) => {
        const { jobs } = useJobStore.getState();
        
        const companyCounts: Record<string, number> = {};
        jobs.forEach(job => {
          companyCounts[job.company] = (companyCounts[job.company] || 0) + 1;
        });
        
        return Object.entries(companyCounts)
          .map(([company, count]) => ({ company, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, limit);
      },
      
      getSkillFrequency: (limit = 8) => {
        const { resumes } = useResumeStore.getState();
        
        const skillCounts: Record<string, number> = {};
        resumes.forEach(resume => {
          resume.skills.forEach(skill => {
            skillCounts[skill] = (skillCounts[skill] || 0) + 1;
          });
        });
        
        return Object.entries(skillCounts)
          .map(([skill, count]) => ({ skill, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, limit);
      },
      
      getSuccessRate: () => {
        const { jobs } = useJobStore.getState();
        
        if (jobs.length === 0) return 0;
        
        const appliedJobs = jobs.filter(job => 
          job.status === 'interview' || 
          job.status === 'offer' || 
          job.status === 'rejected'
        );
        
        if (appliedJobs.length === 0) return 0;
        
        const successfulJobs = appliedJobs.filter(job => job.status === 'offer');
        return Math.round((successfulJobs.length / appliedJobs.length) * 100);
      },
      
      getTrendInsights: () => {
        const monthlyData = get().getMonthlyApplications();
        const statusData = get().getStatusDistribution();
        
        const positiveTrends: string[] = [];
        const recommendations: string[] = [];
        const areasForImprovement: string[] = [];
        
        // Analyze monthly trends
        if (monthlyData.length >= 2) {
          const lastMonth = monthlyData[monthlyData.length - 1].count;
          const prevMonth = monthlyData[monthlyData.length - 2].count;
          
          if (lastMonth > prevMonth) {
            positiveTrends.push(`Applications increased by ${lastMonth - prevMonth} from last month`);
          } else if (lastMonth < prevMonth) {
            areasForImprovement.push(`Applications decreased by ${prevMonth - lastMonth} from last month`);
          }
        }
        
        // Analyze status distribution
        const interviewCount = statusData.find(s => s.status === 'interview')?.count || 0;
        const appliedCount = statusData.find(s => s.status === 'applied')?.count || 0;
        
        if (appliedCount > 0) {
          const interviewRate = Math.round((interviewCount / appliedCount) * 100);
          if (interviewRate < 20) {
            recommendations.push('Improve application targeting to increase interview rate');
          } else if (interviewRate > 30) {
            positiveTrends.push(`Excellent interview conversion rate: ${interviewRate}%`);
          }
        }
        
        // General recommendations
        if (statusData.find(s => s.status === 'saved')?.count || 0 > 3) {
          recommendations.push('Consider applying to saved jobs to increase opportunities');
        }
        
        const offerCount = statusData.find(s => s.status === 'offer')?.count || 0;
        if (offerCount > 0) {
          positiveTrends.push(`Successfully received ${offerCount} offer${offerCount > 1 ? 's' : ''}`);
        }
        
        // Skill recommendations
        recommendations.push('Update your resume skills based on current job market demands');
        recommendations.push('Practice technical interviews for roles you\'re targeting');
        
        return {
          positiveTrends,
          recommendations,
          areasForImprovement,
        };
      },
      
      getAIInsights: () => {
        const { jobs } = useJobStore.getState();
        const { resumes } = useResumeStore.getState();
        
        const appliedJobs = jobs.filter(job => job.status !== 'saved');
        const interviewJobs = jobs.filter(job => job.status === 'interview');
        const offerJobs = jobs.filter(job => job.status === 'offer');
        
        const applicationRate = appliedJobs.length > 0 
          ? Math.round((interviewJobs.length / appliedJobs.length) * 100)
          : 0;
          
        const interviewConversion = interviewJobs.length > 0
          ? Math.round((offerJobs.length / interviewJobs.length) * 100)
          : 0;
          
        const offerRate = appliedJobs.length > 0
          ? Math.round((offerJobs.length / appliedJobs.length) * 100)
          : 0;
        
        // Calculate overall score based on multiple factors
        const resumeScore = resumes.length > 0
          ? resumes.reduce((sum, r) => sum + (r.compatibilityScore || 0), 0) / resumes.length
          : 0;
          
        const jobCountScore = Math.min(jobs.length * 2, 30); // Up to 30 points for activity
        const successScore = get().getSuccessRate() * 0.7; // 70% weight on success rate
        
        const overallScore = Math.round(
          (resumeScore * 0.3) + // 30% resume quality
          jobCountScore + // 30% activity level
          successScore // 40% success metrics
        );
        
        return {
          overallScore: Math.min(overallScore, 100),
          applicationRate,
          interviewConversion,
          offerRate,
        };
      },
    }),
    {
      name: 'analytics-storage',
    }
  )
);