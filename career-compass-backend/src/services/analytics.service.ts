import { DateRange } from '../types';

export class AnalyticsService {
  // Job Seeker Analytics
  getJobSeekerAnalytics(userId: string, dateRange?: DateRange) {
    return {
      overview: {
        totalApplications: 24,
        interviews: 8,
        offers: 2,
        successRate: 33.3,
        averageResponseTime: 7
      },
      trends: {
        monthlyApplications: [
          { month: 'Jan', applications: 5, interviews: 2 },
          { month: 'Feb', applications: 8, interviews: 3 },
          { month: 'Mar', applications: 6, interviews: 2 },
          { month: 'Apr', applications: 5, interviews: 1 }
        ],
        statusDistribution: [
          { status: 'Applied', count: 10, color: '#3B82F6' },
          { status: 'Interview', count: 8, color: '#8B5CF6' },
          { status: 'Offer', count: 2, color: '#10B981' },
          { status: 'Rejected', count: 4, color: '#EF4444' }
        ]
      },
      insights: {
        topCompanies: [
          { name: 'Google', applications: 3, interviews: 2 },
          { name: 'Microsoft', applications: 2, interviews: 1 },
          { name: 'Amazon', applications: 2, interviews: 1 }
        ],
        inDemandSkills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Python'],
        recommendations: [
          'Consider adding more cloud experience to your resume',
          'Practice system design interviews',
          'Network with engineers at target companies'
        ]
      }
    };
  }

  // Job Creator Analytics
  getJobCreatorAnalytics(userId: string, dateRange?: DateRange) {
    return {
      overview: {
        totalPosts: 5,
        activePosts: 3,
        totalApplicants: 47,
        totalHired: 8,
        timeToHire: 14
      },
      funnel: {
        new: 47,
        reviewing: 15,
        shortlisted: 10,
        interviewed: 8,
        hired: 8
      },
      trends: {
        applicantsOverTime: [
          { week: 'Week 1', applicants: 12 },
          { week: 'Week 2', applicants: 15 },
          { week: 'Week 3', applicants: 10 },
          { week: 'Week 4', applicants: 10 }
        ],
        topSources: [
          { source: 'LinkedIn', applicants: 25 },
          { source: 'Company Website', applicants: 12 },
          { source: 'Referrals', applicants: 10 }
        ]
      },
      metrics: {
        costPerHire: 4500,
        applicantSatisfaction: 4.2,
        diversityMetrics: {
          gender: { male: 60, female: 35, other: 5 },
          experience: { entry: 20, mid: 50, senior: 30 }
        }
      }
    };
  }

  // Quiz/Assessment Analytics
  getQuizAnalytics(userId: string) {
    return {
      totalQuizzes: 5,
      averageScore: 78,
      skillGaps: [
        { skill: 'System Design', score: 65, recommendedResources: ['Designing Data-Intensive Applications', 'Grokking System Design'] },
        { skill: 'TypeScript', score: 70, recommendedResources: ['TypeScript Deep Dive', 'Advanced TypeScript'] },
        { skill: 'AWS', score: 60, recommendedResources: ['AWS Certified Solutions Architect', 'AWS Tutorials'] }
      ],
      progress: [
        { date: '2024-01-01', score: 65 },
        { date: '2024-01-15', score: 72 },
        { date: '2024-02-01', score: 78 },
        { date: '2024-02-15', score: 82 }
      ]
    };
  }
}

export default AnalyticsService;