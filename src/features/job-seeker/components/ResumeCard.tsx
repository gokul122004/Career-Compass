import React from 'react';
import { FileText, Star, Calendar, Download, Edit2, Trash2 } from 'lucide-react';
import { Resume } from '@shared/types';
import { Button } from '@shared/components/Button';

interface ResumeCardProps {
  resume: Resume;
  onEdit: (resume: Resume) => void;
  onDelete: (id: string) => void;
  onAnalyze: (resume: Resume) => void;
}

export const ResumeCard: React.FC<ResumeCardProps> = ({ 
  resume, 
  onEdit, 
  onDelete, 
  onAnalyze 
}) => {
  const handleDownload = () => {
    // In a real app, this would download the actual file
    alert(`Downloading ${resume.fileName}`);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{resume.title}</h3>
            <p className="text-sm text-gray-600">{resume.fileName}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(resume)}
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(resume.id)}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      {/* Compatibility Score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">AI Compatibility Score</span>
          {resume.compatibilityScore && (
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
              <span className="text-lg font-bold text-gray-900">{resume.compatibilityScore}%</span>
            </div>
          )}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${resume.compatibilityScore || 0}%` }}
          />
        </div>
      </div>
      
      {/* Skills */}
      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Skills</div>
        <div className="flex flex-wrap gap-2">
          {resume.skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      
      {/* Extracted Text Preview */}
      {resume.extractedText && (
        <div className="mb-4">
          <div className="text-sm font-medium text-gray-700 mb-2">Extracted Content</div>
          <p className="text-sm text-gray-600 line-clamp-3">
            {resume.extractedText}
          </p>
        </div>
      )}
      
      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center text-sm text-gray-500">
          <Calendar className="w-4 h-4 mr-2" />
          {new Date(resume.createdAt).toLocaleDateString()}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          <Button
            size="sm"
            onClick={() => onAnalyze(resume)}
          >
            AI Analysis
          </Button>
        </div>
      </div>
    </div>
  );
};