import React from 'react';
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

// Job Creator Pages
import { JobCreatorDashboard } from '@features/job-creator/pages/Dashboard';

function App() {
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

          {/* Job Creator Protected Routes */}
          <Route path="/job-creator/dashboard" element={
            <ProtectedRoute requiredRole="job-creator">
              <Layout>
                <JobCreatorDashboard />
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