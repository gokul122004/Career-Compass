import React from 'react';
import { Briefcase, MapPin, DollarSign, Calendar, ExternalLink, MoreVertical } from 'lucide-react';
import { JobApplication, JobStatus } from '@shared/types';
import { Button } from '@shared/components/Button';

interface JobCardProps {
  job: JobApplication;
  onEdit: (job: JobApplication) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: JobStatus) => void;
}

const statusColors: Record<JobStatus, string> = {
  saved: 'bg-gray-100 text-gray-800',
  applied: 'bg-blue-100 text-blue-800',
  interview: 'bg-purple-100 text-purple-800',
  offer: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
};

const statusLabels: Record<JobStatus, string> = {
  saved: 'Saved',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

export const JobCard: React.FC<JobCardProps> = ({ job, onEdit, onDelete, onStatusChange }) => {
  const [showMenu, setShowMenu] = React.useState(false);

  const handleStatusChange = (newStatus: JobStatus) => {
    onStatusChange(job.id, newStatus);
    setShowMenu(false);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">{job.position}</h3>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <MoreVertical className="w-5 h-5 text-gray-500" />
              </button>
              
              {showMenu && (
                <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                  <button
                    onClick={() => onEdit(job)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(job.id)}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center mt-1 text-gray-600">
            <Briefcase className="w-4 h-4 mr-2" />
            <span className="font-medium">{job.company}</span>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[job.status]}`}>
          {statusLabels[job.status]}
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        {job.location && (
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{job.location}</span>
          </div>
        )}
        
        {job.salary && (
          <div className="flex items-center text-gray-600">
            <DollarSign className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{job.salary}</span>
          </div>
        )}
        
        {job.appliedDate && (
          <div className="flex items-center text-gray-600">
            <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>Applied: {new Date(job.appliedDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>
      
      {job.notes && (
        <div className="mb-4">
          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
            {job.notes}
          </p>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          {job.jobUrl && (
            <a
              href={job.jobUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              Job Link
            </a>
          )}
        </div>
        
        <div className="flex space-x-2">
          {Object.entries(statusLabels).map(([status, label]) => (
            job.status !== status && (
              <button
                key={status}
                onClick={() => handleStatusChange(status as JobStatus)}
                className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Mark as {label}
              </button>
            )
          ))}
        </div>
      </div>
    </div>
  );
};