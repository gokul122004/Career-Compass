import React from 'react';
import { TrendingUp, Target, Award, BarChart3, Download, RefreshCw } from 'lucide-react';
import { LineChart } from '../components/charts/LineChart';
import { DoughnutChart } from '../components/charts/DoughnutChart';
import { BarChart } from '../components/charts/BarChart';
import { useAnalyticsStore } from '../stores/analyticsStore';
import { useJobStore } from '../stores/jobStore';
import { Card } from '@shared/components/Card';
import { Button } from '@shared/components/Button';

const statusColors: Record<string, string> = {
  saved: '#94a3b8',
  applied: '#3b82f6',
  interview: '#8b5cf6',
  offer: '#10b981',
  rejected: '#ef4444',
};

const statusLabels: Record<string, string> = {
  saved: 'Saved',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

export const Analytics: React.FC = () => {
  const { getStats } = useJobStore();
  const {
    getMonthlyApplications,
    getStatusDistribution,
    getTopCompanies,
    getSkillFrequency,
    getSuccessRate,
    getTrendInsights,
    getAIInsights,
  } = useAnalyticsStore();

  const monthlyData = getMonthlyApplications();
  const statusData = getStatusDistribution();
  const topCompanies = getTopCompanies();
  const topSkills = getSkillFrequency();
  const successRate = getSuccessRate();
  const trendInsights = getTrendInsights();
  const aiInsights = getAIInsights();

  const jobStats = getStats();

  // Prepare data for charts
  const lineChartData = {
    labels: monthlyData.map(item => item.month),
    datasets: [
      {
        label: 'Applications',
        data: monthlyData.map(item => item.count),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
      },
    ],
  };

  const doughnutChartData = {
    labels: statusData.map(item => statusLabels[item.status]),
    datasets: [
      {
        data: statusData.map(item => item.count),
        backgroundColor: statusData.map(item => statusColors[item.status]),
        borderColor: statusData.map(item => statusColors[item.status]),
        borderWidth: 1,
      },
    ],
  };

  const companyBarChartData = {
    labels: topCompanies.map(item => item.company),
    datasets: [
      {
        label: 'Applications',
        data: topCompanies.map(item => item.count),
        backgroundColor: 'rgba(139, 92, 246, 0.7)',
        borderColor: 'rgb(139, 92, 246)',
        borderWidth: 1,
      },
    ],
  };

  const skillBarChartData = {
    labels: topSkills.map(item => item.skill),
    datasets: [
      {
        label: 'Frequency',
        data: topSkills.map(item => item.count),
        backgroundColor: 'rgba(16, 185, 129, 0.7)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
      },
    ],
  };

  const handleExportData = () => {
    // In a real app, this would export data as CSV/JSON
    alert('Data export functionality would be implemented here');
  };

  const handleRefresh = () => {
    // In a real app, this would refresh analytics
    alert('Refreshing analytics data...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your job search performance with AI-powered insights</p>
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
              <p className="text-sm text-gray-600">Overall Score</p>
              <p className="text-2xl font-bold text-gray-900">{aiInsights.overallScore}/100</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">{successRate}%</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Target className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Applications</p>
              <p className="text-2xl font-bold text-gray-900">{jobStats.total}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Interview Conversion</p>
              <p className="text-2xl font-bold text-gray-900">{aiInsights.interviewConversion}%</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Trends */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Trends</h3>
          <div className="h-64">
            <LineChart 
              data={lineChartData} 
              title="Monthly Applications" 
            />
          </div>
        </Card>

        {/* Status Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h3>
          <div className="h-64">
            <DoughnutChart 
              data={doughnutChartData} 
              title="Application Status" 
            />
          </div>
        </Card>

        {/* Top Companies */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Companies Applied To</h3>
          <div className="h-64">
            <BarChart 
              data={companyBarChartData} 
              title="Applications by Company" 
            />
          </div>
        </Card>

        {/* Top Skills */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Top Skills</h3>
          <div className="h-64">
            <BarChart 
              data={skillBarChartData} 
              title="Skill Frequency" 
            />
          </div>
        </Card>
      </div>

      {/* AI Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Positive Trends */}
        {trendInsights.positiveTrends.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              Positive Trends
            </h3>
            <ul className="space-y-3">
              {trendInsights.positiveTrends.map((trend, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                  <span className="text-gray-700">{trend}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Recommendations */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            AI Recommendations
          </h3>
          <ul className="space-y-3">
            {trendInsights.recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span className="text-gray-700">{recommendation}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Areas for Improvement */}
        {trendInsights.areasForImprovement.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              Areas for Improvement
            </h3>
            <ul className="space-y-3">
              {trendInsights.areasForImprovement.map((area, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></div>
                  <span className="text-gray-700">{area}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {/* Detailed Metrics */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Detailed Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{aiInsights.applicationRate}%</div>
            <div className="text-sm text-gray-600">Application to Interview Rate</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${aiInsights.applicationRate}%` }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{aiInsights.interviewConversion}%</div>
            <div className="text-sm text-gray-600">Interview to Offer Rate</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${aiInsights.interviewConversion}%` }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{aiInsights.offerRate}%</div>
            <div className="text-sm text-gray-600">Overall Offer Rate</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${aiInsights.offerRate}%` }}
              />
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{jobStats.recentCount}</div>
            <div className="text-sm text-gray-600">Applications (Last 30 Days)</div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((jobStats.recentCount / 20) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Tips Section */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 Analytics Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Improving Your Metrics</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Apply to 5-10 relevant jobs per week for consistent activity
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Customize your resume for each application to improve conversion rates
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Track your applications to identify what's working
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Focus on companies where you have higher success rates
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Interpreting Your Data</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                A 20-30% application-to-interview rate is considered good
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Look for patterns in your successful applications
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Update your skills based on in-demand technologies
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Review AI insights regularly to adjust your strategy
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};