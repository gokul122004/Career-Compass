import React from 'react';
import { User, Mail, Briefcase, GraduationCap, Calendar, MoreVertical, Star, FileText } from 'lucide-react';
import { Applicant, ApplicantStatus } from '@shared/types';
import { Button } from '@shared/components/Button';

interface ApplicantCardProps {
  applicant: Applicant;
  jobTitle: string;
  onStatusChange: (id: string, status: ApplicantStatus) => void;
  onViewResume: (applicant: Applicant) => void;
  onAddNote: (id: string) => void;
  onScheduleInterview: (id: string) => void;
}

const statusColors: Record<ApplicantStatus, string> = {
  new: 'bg-blue-100 text-blue-800',
  reviewing: 'bg-yellow-100 text-yellow-800',
  shortlisted: 'bg-purple-100 text-purple-800',
  rejected: 'bg-red-100 text-red-800',
  interviewed: 'bg-indigo-100 text-indigo-800',
  hired: 'bg-green-100 text-green-800',
};

const statusLabels: Record<ApplicantStatus, string> = {
  new: 'New',
  reviewing: 'Reviewing',
  shortlisted: 'Shortlisted',
  rejected: 'Rejected',
  interviewed: 'Interviewed',
  hired: 'Hired',
};

const statusOptions: ApplicantStatus[] = ['new', 'reviewing', 'shortlisted', 'interviewed', 'hired', 'rejected'];

export const ApplicantCard: React.FC<ApplicantCardProps> = ({
  applicant,
  jobTitle,
  onStatusChange,
  onViewResume,
  onAddNote,
  onScheduleInterview,
}) => {
  const [showMenu, setShowMenu] = React.useState(false);

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStatusIcon = (status: ApplicantStatus) => {
    switch (status) {
      case 'new': return <Star className="w-4 h-4" />;
      case 'reviewing': return <Briefcase className="w-4 h-4" />;
      case 'shortlisted': return <Star className="w-4 h-4" />;
      case 'interviewed': return <Calendar className="w-4 h-4" />;
      case 'hired': return <Briefcase className="w-4 h-4" />;
      case 'rejected': return <Briefcase className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {applicant.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{applicant.name}</h3>
            <div className="flex items-center text-gray-600">
              <Mail className="w-4 h-4 mr-2" />
              <span>{applicant.email}</span>
            </div>
            <div className="text-sm text-gray-500 mt-1">{jobTitle}</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Match Score */}
          <div className="text-right">
            <div className={`text-lg font-bold ${getMatchScoreColor(applicant.matchScore)}`}>
              {applicant.matchScore}%
            </div>
            <div className="text-xs text-gray-500">Match Score</div>
          </div>
          
          {/* Status */}
          <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${statusColors[applicant.status]}`}>
            <span className="mr-2">{getStatusIcon(applicant.status)}</span>
            {statusLabels[applicant.status]}
          </div>
          
          {/* Menu */}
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
                  onClick={() => onViewResume(applicant)}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View Resume
                </button>
                <button
                  onClick={() => onAddNote(applicant.id)}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Add Note
                </button>
                <button
                  onClick={() => onScheduleInterview(applicant.id)}
                  className="w-full px-4 py-2 text-left text-sm text-blue-600 hover:bg-blue-50 flex items-center"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Interview
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Skills */}
      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Skills</div>
        <div className="flex flex-wrap gap-2">
          {applicant.skills.slice(0, 6).map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
            >
              {skill}
            </span>
          ))}
          {applicant.skills.length > 6 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-500 text-sm rounded-full">
              +{applicant.skills.length - 6} more
            </span>
          )}
        </div>
      </div>
      
      {/* Details */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center text-gray-600">
          <Briefcase className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>{applicant.experience} years experience</span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <GraduationCap className="w-4 h-4 mr-2 flex-shrink-0" />
          <span className="truncate">{applicant.education}</span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>Applied: {new Date(applicant.appliedDate).toLocaleDateString()}</span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <Star className="w-4 h-4 mr-2 flex-shrink-0" />
          <span>AI Match: {applicant.matchScore}%</span>
        </div>
      </div>
      
      {/* Notes */}
      {applicant.notes && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="text-sm font-medium text-gray-700 mb-1">Notes</div>
          <p className="text-sm text-gray-600">{applicant.notes}</p>
        </div>
      )}
      
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewResume(applicant)}
        >
          <FileText className="w-4 h-4 mr-2" />
          View Resume
        </Button>
        
        {applicant.status !== 'interviewed' && applicant.status !== 'rejected' && applicant.status !== 'hired' && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onScheduleInterview(applicant.id)}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Interview
          </Button>
        )}
        
        <div className="flex-1" />
        
        <div className="flex space-x-2">
          {statusOptions
            .filter(status => status !== applicant.status)
            .slice(0, 3)
            .map((status) => (
              <button
                key={status}
                onClick={() => onStatusChange(applicant.id, status)}
                className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Mark as {statusLabels[status]}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};