import React from 'react';
import { TrendingUp, Users, Target, Award, Upload, Brain, FileText, BarChart3 } from 'lucide-react';
import { Card } from '@shared/components/Card';
import { Button } from '@shared/components/Button';
import { useButtonActions } from '@/features/shared/utils/buttonActions';
import { useNavigate } from 'react-router-dom';

export const JobSeekerDashboard: React.FC = () => {
  const { handleQuickAction } = useButtonActions();
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Total Applications',
      value: '24',
      change: '+12%',
      icon: TrendingUp,
      color: 'bg-blue-500',
    },
    {
      title: 'Interviews',
      value: '8',
      change: '+33%',
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      title: 'Offers',
      value: '2',
      change: '+100%',
      icon: Target,
      color: 'bg-green-500',
    },
    {
      title: 'Success Rate',
      value: '8.3%',
      change: '+2.1%',
      icon: Award,
      color: 'bg-orange-500',
    },
  ];

  const recentActivity = [
    { id: 1, action: 'Applied to Senior Developer at Google', time: '2 hours ago' },
    { id: 2, action: 'Resume analysis completed - Score: 85%', time: '1 day ago' },
    { id: 3, action: 'Scheduled interview with Amazon', time: '2 days ago' },
    { id: 4, action: 'Updated resume with new skills', time: '3 days ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your job search overview.</p>
        </div>
        <Button
          onClick={() => navigate('/job-seeker/jobs')}
        >
          + Add New Job
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <div className="flex items-baseline mt-2">
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <span className="ml-2 text-sm text-green-600 font-medium">
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/job-seeker/resumes')}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Resume
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => handleQuickAction('analyze-jd')}
            >
              <FileText className="w-4 h-4 mr-2" />
              Analyze Job Description
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/job-seeker/quiz')}
            >
              <Brain className="w-4 h-4 mr-2" />
              Take Skills Quiz
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => handleQuickAction('generate-report')}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Generate Resume Report
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Application Trends */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Application Trends</h2>
          <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm">
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>Last year</option>
          </select>
        </div>
        
        {/* Placeholder for Chart - We'll add real charts later */}
        <div className="h-64 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">📈</div>
            <p className="text-gray-600">Application trends chart will appear here</p>
          </div>
        </div>
      </Card>
    </div>
  );
};