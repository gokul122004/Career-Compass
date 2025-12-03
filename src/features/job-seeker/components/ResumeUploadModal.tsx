import React, { useState, useCallback } from 'react';
import { X, Upload, FileText, AlertCircle } from 'lucide-react';
import { useResumeStore } from '../stores/resumeStore';
import { Button } from '@shared/components/Button';
import toast from 'react-hot-toast';

interface ResumeUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeUploadModal: React.FC<ResumeUploadModalProps> = ({ 
  isOpen, 
  onClose 
}) => {
  const { addResume, extractSkills } = useResumeStore();
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [extractedSkills, setExtractedSkills] = useState<string[]>([]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      setTitle(droppedFile.name.replace('.pdf', ''));
      
      // Mock skill extraction from file (in real app, this would parse the PDF)
      setTimeout(() => {
        const mockSkills = ['React', 'TypeScript', 'Node.js', 'AWS'];
        setExtractedSkills(mockSkills);
      }, 500);
    } else {
      toast.error('Please upload a PDF file');
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setTitle(selectedFile.name.replace('.pdf', ''));
      
      // Mock skill extraction
      setTimeout(() => {
        const mockSkills = ['React', 'TypeScript', 'Node.js', 'AWS'];
        setExtractedSkills(mockSkills);
      }, 500);
    } else {
      toast.error('Please upload a PDF file');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !file) {
      toast.error('Please provide a title and select a file');
      return;
    }

    setIsUploading(true);
    
    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create resume object
      const newResume = {
        userId: '1', // From auth in real app
        title,
        fileName: file.name,
        fileUrl: '#', // In real app, this would be the uploaded file URL
        skills: extractedSkills,
        extractedText: `Resume for ${title} - Skills: ${extractedSkills.join(', ')}`,
        compatibilityScore: Math.floor(Math.random() * 30) + 70, // Mock score 70-100
      };
      
      addResume(newResume);
      toast.success('Resume uploaded successfully!');
      
      // Reset form
      setTitle('');
      setFile(null);
      setExtractedSkills([]);
      onClose();
    } catch (error) {
      toast.error('Failed to upload resume');
    } finally {
      setIsUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Upload Resume</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resume Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field"
              placeholder="e.g., Senior Developer Resume v2"
              required
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resume File (PDF only) *
            </label>
            
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                isDragging
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-upload')?.click()}
            >
              <input
                id="file-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                  {file ? (
                    <FileText className="w-8 h-8 text-blue-600" />
                  ) : (
                    <Upload className="w-8 h-8 text-blue-600" />
                  )}
                </div>
                
                <div>
                  {file ? (
                    <>
                      <p className="text-lg font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-600">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-lg font-medium text-gray-900">
                        Drag & drop your resume PDF here
                      </p>
                      <p className="text-sm text-gray-600">or click to browse</p>
                    </>
                  )}
                </div>
                
                <p className="text-xs text-gray-500">Only PDF files are supported</p>
              </div>
            </div>
          </div>

          {/* Extracted Skills */}
          {extractedSkills.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Extracted Skills
                </label>
                <span className="text-xs text-gray-500">Click to remove</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {extractedSkills.map((skill, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      setExtractedSkills(prev => prev.filter((_, i) => i !== index));
                    }}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full hover:bg-blue-200 transition-colors flex items-center"
                  >
                    {skill}
                    <X className="w-3 h-3 ml-2" />
                  </button>
                ))}
              </div>
              
              {/* Add Custom Skill */}
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Add a skill..."
                  className="input-field text-sm"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const input = e.currentTarget;
                      const skill = input.value.trim();
                      if (skill && !extractedSkills.includes(skill)) {
                        setExtractedSkills(prev => [...prev, skill]);
                        input.value = '';
                      }
                    }
                  }}
                />
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">Tips for better results</h3>
                <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside space-y-1">
                  <li>Use a clean, well-formatted PDF resume</li>
                  <li>Include relevant keywords in your skills section</li>
                  <li>Update extracted skills to match your actual expertise</li>
                  <li>Upload multiple versions for different job types</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isUploading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isUploading}
              disabled={!title.trim() || !file || isUploading}
            >
              {isUploading ? 'Uploading...' : 'Upload Resume'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};