import React from 'react';
import { Briefcase, MapPin, DollarSign, Users, MoreVertical, Clock, CheckCircle, Edit2, Trash2 } from 'lucide-react';
import { JobPost, JobPostStatus } from '@shared/types';
import { Button } from '@shared/components/Button';

interface JobPostCardProps {
  jobPost: JobPost;
  onEdit: (jobPost: JobPost) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: JobPostStatus) => void;
  onViewApplicants: (id: string) => void;
}

const statusColors: Record<JobPostStatus, string> = {
  draft: 'bg-gray-100 text-gray-800',
  published: 'bg-green-100 text-green-800',
  closed: 'bg-red-100 text-red-800',
};

const statusLabels: Record<JobPostStatus, string> = {
  draft: 'Draft',
  published: 'Published',
  closed: 'Closed',
};

export const JobPostCard: React.FC<JobPostCardProps> = ({ 
  jobPost, 
  onEdit, 
  onDelete, 
  onStatusChange,
  onViewApplicants 
}) => {
  const [showMenu, setShowMenu] = React.useState(false);

  const formatSalary = (salary?: { min: number; max: number; currency: string }) => {
    if (!salary) return 'Not specified';
    return `${salary.currency} ${salary.min.toLocaleString()} - ${salary.max.toLocaleString()}`;
  };

  const getStatusIcon = (status: JobPostStatus) => {
    switch (status) {
      case 'draft': return <Clock className="w-4 h-4" />;
      case 'published': return <CheckCircle className="w-4 h-4" />;
      case 'closed': return <Trash2 className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">{jobPost.title}</h3>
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
                    onClick={() => onEdit(jobPost)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                  <button
                    onClick={() => onViewApplicants(jobPost.id)}
                    className="w-full px-4 py-2 text-left text-sm text-blue-600 hover:bg-blue-50 flex items-center"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    View Applicants
                  </button>
                  <button
                    onClick={() => onDelete(jobPost.id)}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center mt-1 text-gray-600">
            <Briefcase className="w-4 h-4 mr-2" />
            <span className="font-medium">{jobPost.company}</span>
            {jobPost.department && (
              <span className="ml-2 text-sm">• {jobPost.department}</span>
            )}
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${statusColors[jobPost.status]}`}>
          <span className="mr-2">{getStatusIcon(jobPost.status)}</span>
          {statusLabels[jobPost.status]}
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex items-center text-gray-600">
          <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{jobPost.location}</span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <DollarSign className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{formatSalary(jobPost.salaryRange)}</span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <Users className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{jobPost.applicantsCount} applicant{jobPost.applicantsCount !== 1 ? 's' : ''}</span>
        </div>
      </div>
      
      {/* Requirements */}
      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Requirements</div>
        <div className="flex flex-wrap gap-2">
          {jobPost.requirements.skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-2 text-sm text-gray-600">
          {jobPost.requirements.experience}+ years experience • {jobPost.requirements.education}
        </div>
      </div>
      
      {/* Description Preview */}
      <div className="mb-4">
        <div className="text-sm text-gray-700 line-clamp-2">
          {jobPost.description}
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Updated: {new Date(jobPost.updatedAt).toLocaleDateString()}
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewApplicants(jobPost.id)}
          >
            <Users className="w-4 h-4 mr-2" />
            Applicants ({jobPost.applicantsCount})
          </Button>
          
          {Object.entries(statusLabels).map(([status, label]) => (
            jobPost.status !== status && (
              <button
                key={status}
                onClick={() => onStatusChange(jobPost.id, status as JobPostStatus)}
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