import React from 'react';
import { Briefcase, Users, Clock, TrendingUp, Calendar, Brain, BarChart3 } from 'lucide-react';
import { Card } from '@shared/components/Card';
import { Button } from '@shared/components/Button';
import { useButtonActions } from '@/features/shared/utils/buttonActions';
import { useNavigate } from 'react-router-dom';

export const JobCreatorDashboard: React.FC = () => {
  
  const navigate = useNavigate();
  const { handleQuickAction } = useButtonActions();

  const stats = [
    {
      title: 'Active Job Posts',
      value: '12',
      change: '+2',
      icon: Briefcase,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Applicants',
      value: '156',
      change: '+24%',
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      title: 'Avg. Time to Hire',
      value: '18 days',
      change: '-2 days',
      icon: Clock,
      color: 'bg-green-500',
    },
    {
      title: 'Conversion Rate',
      value: '6.4%',
      change: '+1.2%',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  const recentApplicants = [
    { id: 1, name: 'John Smith', job: 'Senior Developer', score: 92, status: 'Shortlisted' },
    { id: 2, name: 'Sarah Johnson', job: 'UX Designer', score: 88, status: 'Reviewing' },
    { id: 3, name: 'Mike Chen', job: 'DevOps Engineer', score: 76, status: 'New' },
    { id: 4, name: 'Emma Wilson', job: 'Product Manager', score: 95, status: 'Interviewed' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Recruiter Dashboard</h1>
          <p className="text-gray-600">Manage your hiring pipeline efficiently.</p>
        </div>
        <Button
          onClick={() => navigate('/job-creator/jobs')}
        >
          + Create New Job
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
                    <span className={`ml-2 text-sm font-medium ${
                      stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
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

      {/* Quick Actions & Top Applicants */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/job-creator/applicants')}
            >
              <Users className="w-4 h-4 mr-2" />
              Review New Applicants
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => handleQuickAction('schedule-interviews')}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Interviews
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => handleQuickAction('run-ai-analysis')}
            >
              <Brain className="w-4 h-4 mr-2" />
              Run AI Analysis
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => handleQuickAction('generate-reports')}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Generate Reports
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Applicants</h2>
          <div className="space-y-4">
            {recentApplicants.map((applicant) => (
              <div key={applicant.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{applicant.name}</p>
                  <p className="text-sm text-gray-600">{applicant.job}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{applicant.score}% Match</div>
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      applicant.status === 'Shortlisted' ? 'bg-green-100 text-green-800' :
                      applicant.status === 'Reviewing' ? 'bg-blue-100 text-blue-800' :
                      applicant.status === 'New' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {applicant.status}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Hiring Pipeline */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Hiring Pipeline</h2>
        <div className="h-64 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-gray-600">Hiring pipeline visualization will appear here</p>
          </div>
        </div>
      </Card>
    </div>
  );
};