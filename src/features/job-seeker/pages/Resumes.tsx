import React, { useState } from 'react';
import { Plus, Upload, BarChart3, Filter } from 'lucide-react';
import { ResumeCard } from '../components/ResumeCard';
import { ResumeUploadModal } from '../components/ResumeUploadModal';
import { AIAnalysisModal } from '../components/AIAnalysisModal';
import { useResumeStore } from '../stores/resumeStore';
import { Resume } from '@shared/types';
import { Button } from '@shared/components/Button';
import { Card } from '@shared/components/Card';
import toast from 'react-hot-toast';

export const Resumes: React.FC = () => {
  const { resumes, deleteResume, getStats } = useResumeStore();
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
  const [filter, setFilter] = useState<'all' | 'high-score' | 'low-score'>('all');

  const stats = getStats();

  const handleDeleteResume = (id: string) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      deleteResume(id);
      toast.success('Resume deleted successfully!');
    }
  };

  const handleAnalyzeResume = (resume: Resume) => {
    setSelectedResume(resume);
    setIsAnalysisModalOpen(true);
  };

  const handleEditResume = (resume: Resume) => {
    // In a real app, this would open an edit modal
    alert(`Edit functionality for ${resume.title} would open here`);
  };

  const filteredResumes = React.useMemo(() => {
    let result = resumes;
    
    if (filter === 'high-score') {
      result = result.filter(r => (r.compatibilityScore || 0) >= 80);
    } else if (filter === 'low-score') {
      result = result.filter(r => (r.compatibilityScore || 0) < 80);
    }
    
    return result.sort((a, b) => (b.compatibilityScore || 0) - (a.compatibilityScore || 0));
  }, [resumes, filter]);

  const topSkills = React.useMemo(() => {
    const skillsFrequency = stats.skillsFrequency;
    return Object.entries(skillsFrequency)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([skill]) => skill);
  }, [stats.skillsFrequency]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Resume Manager</h1>
          <p className="text-gray-600">Upload, manage, and analyze your resumes with AI</p>
        </div>
        <Button onClick={() => setIsUploadModalOpen(true)}>
          <Upload className="w-4 h-4 mr-2" />
          Upload Resume
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Resumes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Compatibility Score</p>
              <p className="text-2xl font-bold text-gray-900">{stats.avgScore}%</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Top Skills</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {topSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex space-x-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Resumes
              </button>
              <button
                onClick={() => setFilter('high-score')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'high-score'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                High Score (80%+)
              </button>
              <button
                onClick={() => setFilter('low-score')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'low-score'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Needs Improvement
              </button>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            {filteredResumes.length} of {resumes.length} resumes
          </div>
        </div>
      </Card>

      {/* Resume List */}
      {filteredResumes.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredResumes.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onEdit={handleEditResume}
              onDelete={handleDeleteResume}
              onAnalyze={handleAnalyzeResume}
            />
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <div className="text-4xl mb-4">📄</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No resumes found</h3>
          <p className="text-gray-600 mb-4">
            {filter !== 'all'
              ? 'No resumes match your filter criteria'
              : 'Upload your first resume to get started with AI analysis'
            }
          </p>
          <Button onClick={() => setIsUploadModalOpen(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Upload Your First Resume
          </Button>
        </Card>
      )}

      {/* Tips Section */}
      {resumes.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Tips for Better Resumes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">For ATS Compatibility</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Use standard section headings (Experience, Education, Skills)</li>
                <li>• Include relevant keywords from job descriptions</li>
                <li>• Save as PDF to preserve formatting</li>
                <li>• Use bullet points for readability</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">For Better Analysis</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Upload multiple versions for different roles</li>
                <li>• Keep skills section updated and specific</li>
                <li>• Include quantifiable achievements</li>
                <li>• Review and update extracted skills</li>
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Modals */}
      <ResumeUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
      
      <AIAnalysisModal
        isOpen={isAnalysisModalOpen}
        onClose={() => setIsAnalysisModalOpen(false)}
        resume={selectedResume}
      />
    </div>
  );
};