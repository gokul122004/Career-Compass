import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Button } from '@shared/components/Button';
import { Card } from '@shared/components/Card';
import toast from 'react-hot-toast';

export const Login: React.FC = () => {
  const { mode } = useParams<{ mode: 'job-seeker' | 'job-creator' }>();
  const navigate = useNavigate();
  const { login, isLoading } = useAuthStore();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!mode) {
      toast.error('Invalid mode selected');
      return;
    }

    try {
      await login(email, password, mode);
      toast.success(`Welcome to ${mode === 'job-seeker' ? 'Job Seeker' : 'Job Creator'} mode!`);
      navigate(`/${mode}/dashboard`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed');
    }
  };

  const fillDemoCredentials = () => {
    if (mode === 'job-seeker') {
      setEmail('jobseeker@example.com');
      setPassword('demo123');
    } else {
      setEmail('recruiter@example.com');
      setPassword('demo123');
    }
  };

  const modeTitle = mode === 'job-seeker' ? 'Job Seeker' : 'Job Creator';

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card className="relative">
          <Link
            to="/"
            className="absolute top-4 left-4 flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to mode selection
          </Link>

          <div className="text-center pt-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {modeTitle} Login
            </h1>
            <p className="text-gray-600 mb-6">
              Sign in to access your dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              loading={isLoading}
              disabled={isLoading}
            >
              Sign In
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="text-sm text-primary-600 hover:text-primary-800 transition-colors"
              >
                Use demo credentials
              </button>
            </div>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 text-center">
              Demo Credentials:
              <br />
              Email: {mode === 'job-seeker' ? 'jobseeker@example.com' : 'recruiter@example.com'}
              <br />
              Password: demo123
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};