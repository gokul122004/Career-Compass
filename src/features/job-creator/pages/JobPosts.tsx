import React, { useState } from 'react';
import { Plus, Search, Filter, Briefcase } from 'lucide-react';
import { JobPostCard } from '../components/JobPostCard';
import { JobPostFormModal } from '../components/JobPostFormModal';
import { useJobCreatorStore } from '../stores/jobCreatorStore';
import { JobPost, JobPostStatus } from '@shared/types';
import { Button } from '@shared/components/Button';
import { Card } from '@shared/components/Card';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const statusFilters: { value: JobPostStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Jobs' },
  { value: 'draft', label: 'Drafts' },
  { value: 'published', label: 'Published' },
  { value: 'closed', label: 'Closed' },
];

export const JobPosts: React.FC = () => {
  const navigate = useNavigate();
  const { jobPosts, createJobPost, updateJobPost, deleteJobPost, getStats } = useJobCreatorStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<JobPostStatus | 'all'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobPost | null>(null);

  const stats = getStats();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredJobPosts = React.useMemo(() => {
    let result = jobPosts;
    
    if (statusFilter !== 'all') {
      result = result.filter(job => job.status === statusFilter);
    }
    
    if (searchQuery.trim()) {
      result = result.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [jobPosts, statusFilter, searchQuery]);

  const handleCreateJob = (jobData: Omit<JobPost, 'id' | 'creatorId' | 'applicantsCount' | 'createdAt' | 'updatedAt'>) => {
    createJobPost(jobData);
    setIsAddModalOpen(false);
    toast.success('Job post created successfully!');
  };

  const handleUpdateJob = (id: string, updates: Partial<JobPost>) => {
    updateJobPost(id, updates);
    setEditingJob(null);
    toast.success('Job post updated successfully!');
  };

  const handleDeleteJob = (id: string) => {
    if (window.confirm('Are you sure you want to delete this job post? All applicants will also be deleted.')) {
      deleteJobPost(id);
      toast.success('Job post deleted successfully!');
    }
  };

  const handleStatusChange = (id: string, status: JobPostStatus) => {
    updateJobPost(id, { status });
    toast.success('Status updated!');
  };

  const handleViewApplicants = (id: string) => {
    navigate(`/job-creator/applicants?job=${id}`);
  };

  const statusCounts = React.useMemo(() => {
    const counts = { draft: 0, published: 0, closed: 0 };
    jobPosts.forEach(job => {
      counts[job.status]++;
    });
    return counts;
  }, [jobPosts]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Posts</h1>
          <p className="text-gray-600">Create and manage your job postings</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Job Post
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Job Posts</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalJobPosts}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Posts</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeJobPosts}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-green-600" />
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
              <Briefcase className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hired</p>
              <p className="text-2xl font-bold text-gray-900">{stats.hiredApplicants}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, company, or location..."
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
                  {filter.label} {filter.value !== 'all' && `(${statusCounts[filter.value as JobPostStatus]})`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Job Posts List */}
      {filteredJobPosts.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobPosts.map((job) => (
            <JobPostCard
              key={job.id}
              jobPost={job}
              onEdit={setEditingJob}
              onDelete={handleDeleteJob}
              onStatusChange={handleStatusChange}
              onViewApplicants={handleViewApplicants}
            />
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <div className="text-4xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No job posts found</h3>
          <p className="text-gray-600 mb-4">
            {searchQuery || statusFilter !== 'all' 
              ? 'Try adjusting your search or filter'
              : 'Create your first job post to start hiring'
            }
          </p>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Job Post
          </Button>
        </Card>
      )}

      {/* Tips Section */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Tips for Effective Job Posts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Writing Compelling Descriptions</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Start with a brief company introduction
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Clearly outline responsibilities and expectations
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Highlight company culture and benefits
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Be specific about required skills and experience
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Attracting Quality Candidates</h4>
            <ul className="text-sm text-gray-700 space-y-2">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Use relevant keywords for better search visibility
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Be transparent about salary ranges
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Include remote/hybrid work options if available
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">ℹ</span>
                Update status regularly to manage applicant expectations
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Modals */}
      <JobPostFormModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleCreateJob}
        mode="add"
      />
      
      {editingJob && (
        <JobPostFormModal
          isOpen={!!editingJob}
          onClose={() => setEditingJob(null)}
          onSubmit={(data) => handleUpdateJob(editingJob.id, data)}
          initialData={editingJob}
          mode="edit"
        />
      )}
    </div>
  );
};