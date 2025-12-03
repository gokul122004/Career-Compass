import React from 'react';
import { Briefcase, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@shared/components/Button';
import { Card } from '@shared/components/Card';

export const ModeSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleModeSelect = (mode: 'job-seeker' | 'job-creator') => {
    navigate(`/auth/${mode}`);
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-primary-600">Career Compass</span>
          </h1>
          <p className="text-gray-600 text-lg">
            Your intelligent job search and hiring platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Job Seeker Card */}
          <Card className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Search className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Job Seeker</h2>
              <p className="text-gray-600 mb-6">
                Find your dream job with intelligent tracking, resume analysis, and personalized insights
              </p>
              <div className="space-y-3 text-left mb-8">
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
                  Track job applications
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
                  AI Resume analysis
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
                  Skills assessment quizzes
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
                  Analytics & insights
                </div>
              </div>
              <Button
                onClick={() => handleModeSelect('job-seeker')}
                className="w-full"
                size="lg"
              >
                Enter as Job Seeker
              </Button>
            </div>
          </Card>

          {/* Job Creator Card */}
          <Card className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mb-6">
                <Briefcase className="w-8 h-8 text-secondary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Job Creator</h2>
              <p className="text-gray-600 mb-6">
                Hire the best talent with AI-powered applicant matching and streamlined hiring workflows
              </p>
              <div className="space-y-3 text-left mb-8">
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3" />
                  Create job postings
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3" />
                  AI Applicant matching
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3" />
                  Track applicants pipeline
                </div>
                <div className="flex items-center text-gray-700">
                  <div className="w-2 h-2 bg-secondary-500 rounded-full mr-3" />
                  Hiring analytics
                </div>
              </div>
              <Button
                onClick={() => handleModeSelect('job-creator')}
                variant="secondary"
                className="w-full"
                size="lg"
              >
                Enter as Job Creator
              </Button>
            </div>
          </Card>
        </div>

        <div className="text-center mt-8 text-gray-500">
          <p>Demo credentials available for both modes</p>
        </div>
      </div>
    </div>
  );
};