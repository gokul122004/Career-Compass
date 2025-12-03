import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { JobCard } from '../components/JobCard';
import { JobFormModal } from '../components/JobFormModal';
import { useJobStore } from '../stores/jobStore';
import { JobApplication, JobStatus } from '@shared/types';
import { Button } from '@shared/components/Button';
import { Card } from '@shared/components/Card';
import toast from 'react-hot-toast';

const statusFilters: { value: JobStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Jobs' },
  { value: 'saved', label: 'Saved' },
  { value: 'applied', label: 'Applied' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
];

export const Jobs: React.FC = () => {
  const { jobs, addJob, updateJob, deleteJob, filterByCompany } = useJobStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<JobStatus | 'all'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredJobs = React.useMemo(() => {
    let result = jobs;
    
    if (statusFilter !== 'all') {
      result = result.filter(job => job.status === statusFilter);
    }
    
    if (searchQuery.trim()) {
      result = filterByCompany(searchQuery);
    }
    
    return result;
  }, [jobs, statusFilter, searchQuery, filterByCompany]);

  const handleAddJob = (jobData: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    addJob(jobData);
    setIsAddModalOpen(false);
    toast.success('Job added successfully!');
  };

  const handleUpdateJob = (id: string, updates: Partial<JobApplication>) => {
    updateJob(id, updates);
    setEditingJob(null);
    toast.success('Job updated successfully!');
  };

  const handleDeleteJob = (id: string) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      deleteJob(id);
      toast.success('Job deleted successfully!');
    }
  };

  const handleStatusChange = (id: string, status: JobStatus) => {
    updateJob(id, { status });
    toast.success('Status updated!');
  };

  const stats = React.useMemo(() => {
    const total = jobs.length;
    const byStatus = jobs.reduce(
      (acc, job) => {
        acc[job.status] = (acc[job.status] || 0) + 1;
        return acc;
      },
      {} as Record<JobStatus, number>
    );
    
    return { total, byStatus };
  }, [jobs]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Applications</h1>
          <p className="text-gray-600">Track and manage all your job applications</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Job
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card className="text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </Card>
        {Object.entries(stats.byStatus).map(([status, count]) => (
          <Card key={status} className="text-center">
            <div className="text-2xl font-bold text-gray-900">{count}</div>
            <div className="text-sm text-gray-600 capitalize">{status}</div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by company or position..."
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
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Job List */}
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onEdit={setEditingJob}
              onDelete={handleDeleteJob}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <div className="text-4xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-600 mb-4">
            {searchQuery || statusFilter !== 'all' 
              ? 'Try adjusting your search or filter'
              : 'Start by adding your first job application'}
          </p>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Job
          </Button>
        </Card>
      )}

      {/* Modals */}
      {isAddModalOpen && (
        <JobFormModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddJob}
          mode="add"
        />
      )}
      
      {editingJob && (
        <JobFormModal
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