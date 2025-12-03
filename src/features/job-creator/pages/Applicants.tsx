import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Users, Search, Filter, Download, Star, Target, Calendar } from 'lucide-react';
import { ApplicantCard } from '../components/ApplicantCard';
import { AIAnalysisModal } from '../components/AIAnalysisModal';
import { useJobCreatorStore } from '../stores/jobCreatorStore';
import { Applicant, ApplicantStatus } from '@shared/types';
import { Button } from '@shared/components/Button';
import { Card } from '@shared/components/Card';
import toast from 'react-hot-toast';

const statusFilters: { value: ApplicantStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Applicants' },
  { value: 'new', label: 'New' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'shortlisted', label: 'Shortlisted' },
  { value: 'interviewed', label: 'Interviewed' },
  { value: 'hired', label: 'Hired' },
  { value: 'rejected', label: 'Rejected' },
];

export const Applicants: React.FC = () => {
  const [searchParams] = useSearchParams();
  const jobPostId = searchParams.get('job');
  
  const { 
    applicants, 
    jobPosts, 
    updateApplicant, 
    getApplicantsByJob,
    getJobPostStats,
    autoShortlistApplicants 
  } = useJobCreatorStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicantStatus | 'all'>('all');
  const [selectedJob, setSelectedJob] = useState<string>(jobPostId || 'all');
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [selectedJobPost, setSelectedJobPost] = useState<any>(null);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // Filter applicants
  const filteredApplicants = React.useMemo(() => {
    let result = applicants;
    
    // Filter by job post
    if (selectedJob !== 'all') {
      result = result.filter(applicant => applicant.jobPostId === selectedJob);
    }
    
    // Filter by status
    if (statusFilter !== 'all') {
      result = result.filter(applicant => applicant.status === statusFilter);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(applicant =>
        applicant.name.toLowerCase().includes(query) ||
        applicant.email.toLowerCase().includes(query) ||
        applicant.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }
    
    return result.sort((a, b) => b.matchScore - a.matchScore);
  }, [applicants, selectedJob, statusFilter, searchQuery]);

  // Get job post for applicant
  const getJobPostForApplicant = (applicant: Applicant) => {
    return jobPosts.find(job => job.id === applicant.jobPostId);
  };

  const handleStatusChange = (id: string, status: ApplicantStatus) => {
    updateApplicant(id, { status });
    toast.success(`Applicant marked as ${status}`);
  };

  const handleViewResume = (applicant: Applicant) => {
    // In a real app, this would open the resume
    toast(`Opening resume for ${applicant.name}`);
  };

  const handleAddNote = (id: string) => {
    const note = prompt('Add a note for this applicant:');
    if (note) {
      updateApplicant(id, { notes: note });
      toast.success('Note added successfully!');
    }
  };

  const handleScheduleInterview = (id: string) => {
    // In a real app, this would open a calendar/scheduling modal
    toast('Interview scheduling would open here');
  };

  const handleRunAIAnalysis = (applicant: Applicant) => {
    const jobPost = getJobPostForApplicant(applicant);
    if (jobPost) {
      setSelectedApplicant(applicant);
      setSelectedJobPost(jobPost);
      setIsAnalysisModalOpen(true);
    } else {
      toast.error('Could not find job post for this applicant');
    }
  };

  const handleAutoShortlist = () => {
    if (selectedJob !== 'all') {
      autoShortlistApplicants(selectedJob);
      toast.success('Auto-shortlisting completed!');
    } else {
      toast.error('Please select a specific job post first');
    }
  };

  const handleExportApplicants = () => {
    // In a real app, this would export as CSV
    toast('Exporting applicants data...');
  };

  // Get stats for selected job or all jobs
  const stats = React.useMemo(() => {
    if (selectedJob !== 'all') {
      return getJobPostStats(selectedJob);
    }
    
    // Overall stats
    const totalApplicants = applicants.length;
    const newApplicants = applicants.filter(app => app.status === 'new').length;
    const shortlisted = applicants.filter(app => app.status === 'shortlisted').length;
    const interviewed = applicants.filter(app => app.status === 'interviewed').length;
    const hired = applicants.filter(app => app.status === 'hired').length;
    
    const avgMatchScore = applicants.length > 0
      ? Math.round(applicants.reduce((sum, app) => sum + app.matchScore, 0) / applicants.length)
      : 0;
    
    return {
      totalApplicants,
      newApplicants,
      shortlisted,
      interviewed,
      hired,
      avgMatchScore,
    };
  }, [selectedJob, applicants, getJobPostStats]);

  const statusCounts = React.useMemo(() => {
    const counts = {
      new: 0, reviewing: 0, shortlisted: 0, 
      interviewed: 0, hired: 0, rejected: 0
    };
    
    const filtered = selectedJob !== 'all' 
      ? applicants.filter(app => app.jobPostId === selectedJob)
      : applicants;
    
    filtered.forEach(applicant => {
      counts[applicant.status]++;
    });
    
    return counts;
  }, [applicants, selectedJob]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Applicants</h1>
          <p className="text-gray-600">Manage and review job applicants</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={handleExportApplicants}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          {selectedJob !== 'all' && (
            <Button onClick={handleAutoShortlist}>
              <Star className="w-4 h-4 mr-2" />
              Auto-Shortlist
            </Button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card className="text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.totalApplicants}</div>
          <div className="text-sm text-gray-600">Total</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.newApplicants}</div>
          <div className="text-sm text-gray-600">New</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-purple-600">{stats.shortlisted}</div>
          <div className="text-sm text-gray-600">Shortlisted</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-indigo-600">{stats.interviewed}</div>
          <div className="text-sm text-gray-600">Interviewed</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-green-600">{stats.hired}</div>
          <div className="text-sm text-gray-600">Hired</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.avgMatchScore}%</div>
          <div className="text-sm text-gray-600">Avg. Match</div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="space-y-4">
          {/* Job Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Job Post
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedJob('all')}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  selectedJob === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Jobs
              </button>
              {jobPosts.map((job) => (
                <button
                  key={job.id}
                  onClick={() => setSelectedJob(job.id)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    selectedJob === job.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {job.title} ({job.applicantsCount})
                </button>
              ))}
            </div>
          </div>

          {/* Search and Status Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or skills..."
                value={searchQuery}
                onChange={handleSearch}
                className="input-field pl-10"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {statusFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setStatusFilter(filter.value)}
                    className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                      statusFilter === filter.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.label} {filter.value !== 'all' && `(${statusCounts[filter.value]})`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Applicant List */}
      {filteredApplicants.length > 0 ? (
        <div className="space-y-6">
          {filteredApplicants.map((applicant) => {
            const jobPost = getJobPostForApplicant(applicant);
            return (
              <ApplicantCard
                key={applicant.id}
                applicant={applicant}
                jobTitle={jobPost?.title || 'Unknown Job'}
                onStatusChange={handleStatusChange}
                onViewResume={handleViewResume}
                onAddNote={handleAddNote}
                onScheduleInterview={handleScheduleInterview}
              />
            );
          })}
        </div>
      ) : (
        <Card className="text-center py-12">
          <div className="text-4xl mb-4">👥</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No applicants found</h3>
          <p className="text-gray-600 mb-4">
            {searchQuery || statusFilter !== 'all' || selectedJob !== 'all'
              ? 'Try adjusting your filters or search'
              : 'Applicants will appear here when they apply to your job posts'
            }
          </p>
        </Card>
      )}

      {/* Bulk Actions & AI Analysis */}
      {filteredApplicants.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🤖 AI-Powered Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="w-full justify-center"
              onClick={() => {
                if (filteredApplicants.length > 0) {
                  handleRunAIAnalysis(filteredApplicants[0]);
                }
              }}
            >
              <Target className="w-4 h-4 mr-2" />
              Analyze Top Candidate
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-center"
              onClick={handleAutoShortlist}
              disabled={selectedJob === 'all'}
            >
              <Star className="w-4 h-4 mr-2" />
              Auto-Shortlist (80%+)
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-center"
              onClick={() => toast('Bulk messaging would open here')}
            >
              <Users className="w-4 h-4 mr-2" />
              Bulk Message
            </Button>
          </div>
        </Card>
      )}

      {/* Tips Section */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Applicant Management Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Efficient Review Process</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Use AI match scores to prioritize reviews
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Schedule batch reviews for similar candidates
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Add notes immediately after reviewing each candidate
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Use auto-shortlist for high-volume applications
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Candidate Experience</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Respond to all applicants within 1-2 weeks
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Provide constructive feedback to rejected candidates
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Keep interview scheduling flexible for candidates
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Maintain clear communication throughout the process
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* AI Analysis Modal */}
      {selectedApplicant && selectedJobPost && (
        <AIAnalysisModal
          isOpen={isAnalysisModalOpen}
          onClose={() => setIsAnalysisModalOpen(false)}
          applicant={selectedApplicant}
          jobPost={selectedJobPost}
        />
      )}
    </div>
  );
};