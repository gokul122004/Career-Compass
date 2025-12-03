import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Award, 
  BarChart3, 
  Download, 
  RefreshCw,
  Clock,
  DollarSign
} from 'lucide-react';
import { LineChart } from '@features/job-seeker/components/charts/LineChart';
import { DoughnutChart } from '@features/job-seeker/components/charts/DoughnutChart';
import { BarChart } from '@features/job-seeker/components/charts/BarChart';
import { useJobCreatorStore } from '../stores/jobCreatorStore';
import { Card } from '@shared/components/Card';
import { Button } from '@shared/components/Button';

export const JobCreatorAnalytics: React.FC = () => {
  const { jobPosts, applicants, getStats } = useJobCreatorStore();

  const stats = getStats();

  // Mock data for charts (in real app, this would come from API/calculations)
  const monthlyApplications = [
    { month: 'Jan', count: 45 },
    { month: 'Feb', count: 52 },
    { month: 'Mar', count: 48 },
    { month: 'Apr', count: 65 },
    { month: 'May', count: 70 },
    { month: 'Jun', count: 58 },
  ];

  const applicantStatusData = [
    { status: 'New', count: 8 },
    { status: 'Reviewing', count: 12 },
    { status: 'Shortlisted', count: 15 },
    { status: 'Interviewed', count: 6 },
    { status: 'Hired', count: 3 },
    { status: 'Rejected', count: 20 },
  ];

  const topJobPosts = jobPosts
    .slice(0, 5)
    .map(job => ({
      title: job.title,
      applicants: job.applicantsCount,
    }));

  const timeToFillData = [
    { range: '1-2 weeks', count: 3 },
    { range: '3-4 weeks', count: 5 },
    { range: '1-2 months', count: 8 },
    { range: '2+ months', count: 4 },
  ];

  // Prepare data for charts
  const lineChartData = {
    labels: monthlyApplications.map(item => item.month),
    datasets: [
      {
        label: 'Applicants',
        data: monthlyApplications.map(item => item.count),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
      },
    ],
  };

  const doughnutChartData = {
    labels: applicantStatusData.map(item => item.status),
    datasets: [
      {
        data: applicantStatusData.map(item => item.count),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(255, 193, 7, 0.8)',
          'rgba(151, 71, 255, 0.8)',
          'rgba(102, 16, 242, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(255, 193, 7)',
          'rgb(151, 71, 255)',
          'rgb(102, 16, 242)',
          'rgb(16, 185, 129)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const jobPostBarChartData = {
    labels: topJobPosts.map(item => item.title.split(' ').slice(0, 2).join(' ')),
    datasets: [
      {
        label: 'Applicants',
        data: topJobPosts.map(item => item.applicants),
        backgroundColor: 'rgba(139, 92, 246, 0.7)',
        borderColor: 'rgb(139, 92, 246)',
        borderWidth: 1,
      },
    ],
  };

  const timeToFillBarChartData = {
    labels: timeToFillData.map(item => item.range),
    datasets: [
      {
        label: 'Jobs',
        data: timeToFillData.map(item => item.count),
        backgroundColor: 'rgba(16, 185, 129, 0.7)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
      },
    ],
  };

  const calculateHiringMetrics = () => {
    const totalApplicants = applicants.length;
    const hiredApplicants = applicants.filter(app => app.status === 'hired').length;
    const interviewedApplicants = applicants.filter(app => app.status === 'interviewed' || app.status === 'hired').length;
    const shortlistedApplicants = applicants.filter(app => app.status === 'shortlisted' || app.status === 'interviewed' || app.status === 'hired').length;

    const offerAcceptanceRate = 85; // Mock data
    const candidateSatisfaction = 92; // Mock data
    const costPerHire = 4500; // Mock data

    return {
      totalApplicants,
      hiredApplicants,
      interviewConversionRate: totalApplicants > 0 ? Math.round((interviewedApplicants / totalApplicants) * 100) : 0,
      shortlistConversionRate: totalApplicants > 0 ? Math.round((shortlistedApplicants / totalApplicants) * 100) : 0,
      offerAcceptanceRate,
      candidateSatisfaction,
      costPerHire,
    };
  };

  const hiringMetrics = calculateHiringMetrics();

  const handleExportData = () => {
    // In a real app, this would export data as CSV/JSON
    toast('Exporting analytics data...');
  };

  const handleRefresh = () => {
    // In a real app, this would refresh analytics
    toast('Refreshing analytics data...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Hiring Analytics</h1>
          <p className="text-gray-600">Track and optimize your hiring process</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" onClick={handleExportData}>
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Open Positions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeJobPosts}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Time to Hire</p>
              <p className="text-2xl font-bold text-gray-900">{stats.avgTimeToHire} days</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Applicants</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalApplicants}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hiring Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalApplicants > 0 
                  ? Math.round((stats.hiredApplicants / stats.totalApplicants) * 100) 
                  : 0}%
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Trends */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Applicant Trends</h3>
          <div className="h-64">
            <LineChart 
              data={lineChartData} 
              title="Monthly Applications" 
            />
          </div>
        </Card>

        {/* Applicant Pipeline */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Applicant Pipeline</h3>
          <div className="h-64">
            <DoughnutChart 
              data={doughnutChartData} 
              title="Applicants by Status" 
            />
          </div>
        </Card>

        {/* Top Job Posts */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Popular Job Posts</h3>
          <div className="h-64">
            <BarChart 
              data={jobPostBarChartData} 
              title="Applicants per Job" 
            />
          </div>
        </Card>

        {/* Time to Fill */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Time to Fill Positions</h3>
          <div className="h-64">
            <BarChart 
              data={timeToFillBarChartData} 
              title="Days to Fill" 
            />
          </div>
        </Card>
      </div>

      {/* Detailed Hiring Metrics */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Detailed Hiring Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{hiringMetrics.interviewConversionRate}%</div>
            <div className="text-sm text-gray-600">Interview Conversion Rate</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${hiringMetrics.interviewConversionRate}%` }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{hiringMetrics.shortlistConversionRate}%</div>
            <div className="text-sm text-gray-600">Shortlist Conversion Rate</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${hiringMetrics.shortlistConversionRate}%` }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{hiringMetrics.offerAcceptanceRate}%</div>
            <div className="text-sm text-gray-600">Offer Acceptance Rate</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${hiringMetrics.offerAcceptanceRate}%` }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{hiringMetrics.candidateSatisfaction}%</div>
            <div className="text-sm text-gray-600">Candidate Satisfaction</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${hiringMetrics.candidateSatisfaction}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Cost Analysis */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💰 Cost Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <DollarSign className="w-5 h-5 text-gray-600 mr-2" />
              <h4 className="font-medium text-gray-900">Cost per Hire</h4>
            </div>
            <div className="text-2xl font-bold text-gray-900">${hiringMetrics.costPerHire.toLocaleString()}</div>
            <div className="text-sm text-gray-600 mt-2">Industry average: $4,000</div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <Users className="w-5 h-5 text-gray-600 mr-2" />
              <h4 className="font-medium text-gray-900">Total Hiring Cost</h4>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              ${(hiringMetrics.costPerHire * stats.hiredApplicants).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600 mt-2">
              For {stats.hiredApplicants} hire{stats.hiredApplicants !== 1 ? 's' : ''}
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <TrendingUp className="w-5 h-5 text-gray-600 mr-2" />
              <h4 className="font-medium text-gray-900">ROI on Hiring</h4>
            </div>
            <div className="text-2xl font-bold text-gray-900">4.2x</div>
            <div className="text-sm text-gray-600 mt-2">Return on investment from new hires</div>
          </div>
        </div>
      </Card>

      {/* AI Insights & Recommendations */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Award className="w-5 h-5 mr-2 text-blue-600" />
          AI Insights & Recommendations
        </h3>
        
        <div className="space-y-6">
          {/* Positive Trends */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              Positive Trends
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="font-medium text-green-800 mb-1">High Candidate Quality</div>
                <p className="text-sm text-green-700">
                  Your job descriptions attract qualified candidates with relevant experience
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="font-medium text-green-800 mb-1">Efficient Screening</div>
                <p className="text-sm text-green-700">
                  AI matching is helping you identify top candidates 40% faster
                </p>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              Improvement Opportunities
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="font-medium text-blue-800 mb-1">Reduce Time-to-Hire</div>
                <p className="text-sm text-blue-700">
                  Streamline interview scheduling to reduce average hiring time by 15%
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="font-medium text-blue-800 mb-1">Improve Offer Acceptance</div>
                <p className="text-sm text-blue-700">
                  Consider competitive benefits to increase offer acceptance rate
                </p>
              </div>
            </div>
          </div>

          {/* Actionable Steps */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Next Steps</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-700">Review and optimize job descriptions for underperforming roles</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-700">Implement structured interview process for consistency</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-700">Set up automated candidate communication for better experience</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-700">Track source of best candidates and invest in those channels</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

// Add missing import
import { Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';