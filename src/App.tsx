import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ProtectedRoute } from '@features/shared/components/ProtectedRoute';
import { Layout } from '@features/shared/layouts/Layout';

// Auth Pages
import { ModeSelection } from '@auth/pages/ModeSelection';
import { Login } from '@auth/pages/Login';

// Job Seeker Pages
import { JobSeekerDashboard } from '@features/job-seeker/pages/Dashboard';
import { Jobs } from '@features/job-seeker/pages/Jobs';
import { Resumes } from '@features/job-seeker/pages/Resumes';
import { Analytics } from '@features/job-seeker/pages/Analytics';
import { QuizPage } from '@features/job-seeker/pages/Quiz';

// Job Creator Pages
import { JobCreatorDashboard } from '@features/job-creator/pages/Dashboard';
import { JobPosts } from '@features/job-creator/pages/JobPosts';
import { Applicants } from '@features/job-creator/pages/Applicants';
import { JobCreatorAnalytics } from '@features/job-creator/pages/Analytics';

// Shared Pages
import { Settings } from '@features/shared/pages/Settings';
import { Help } from '@features/shared/pages/Help';
import { useSettingsStore } from './features/shared/stores/settingsStore';

function App() {

  const { theme } = useSettingsStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme])
  return (
    <>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<ModeSelection />} />
          <Route path="/auth/:mode" element={<Login />} />

          {/* Job Seeker Protected Routes */}
          <Route path="/job-seeker/dashboard" element={
            <ProtectedRoute requiredRole="job-seeker">
              <Layout>
                <JobSeekerDashboard />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/job-seeker/jobs" element={
            <ProtectedRoute requiredRole="job-seeker">
              <Layout>
                <Jobs />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/job-seeker/resumes" element={
            <ProtectedRoute requiredRole="job-seeker">
              <Layout>
                <Resumes />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/job-seeker/analytics" element={
            <ProtectedRoute requiredRole="job-seeker">
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/job-seeker/quiz" element={
            <ProtectedRoute requiredRole="job-seeker">
              <Layout>
                <QuizPage />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Job Creator Protected Routes */}
          <Route path="/job-creator/dashboard" element={
            <ProtectedRoute requiredRole="job-creator">
              <Layout>
                <JobCreatorDashboard />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/job-creator/jobs" element={
            <ProtectedRoute requiredRole="job-creator">
              <Layout>
                <JobPosts />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/job-creator/applicants" element={
            <ProtectedRoute requiredRole="job-creator">
              <Layout>
                <Applicants />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/job-creator/analytics" element={
            <ProtectedRoute requiredRole="job-creator">
              <Layout>
                <JobCreatorAnalytics />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Shared Protected Routes */}
          <Route path="/settings" element={
            <ProtectedRoute>
              <Layout>
                <Settings />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/help" element={
            <ProtectedRoute>
              <Layout>
                <Help />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            style: {
              background: '#10b981',
            },
          },
          error: {
            style: {
              background: '#ef4444',
            },
          },
        }}
      />
    </>
  );
}

export default App;