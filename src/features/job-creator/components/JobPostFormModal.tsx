import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { JobPost, JobPostStatus } from '@shared/types';
import { Button } from '@shared/components/Button';

interface JobPostFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (jobData: Omit<JobPost, 'id' | 'creatorId' | 'applicantsCount' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: JobPost;
  mode: 'add' | 'edit';
}

const statusOptions: { value: JobPostStatus; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'closed', label: 'Closed' },
];

export const JobPostFormModal: React.FC<JobPostFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  mode,
}) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    company: initialData?.company || 'TechCorp Inc.',
    department: initialData?.department || '',
    location: initialData?.location || '',
    salaryRange: initialData?.salaryRange || {
      min: 80000,
      max: 120000,
      currency: 'USD',
    },
    description: initialData?.description || '',
    requirements: initialData?.requirements || {
      skills: [] as string[],
      experience: 3,
      education: 'Bachelor\'s degree preferred',
    },
    status: initialData?.status || 'draft' as JobPostStatus,
  });

  const [newSkill, setNewSkill] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSalaryChange = (field: 'min' | 'max' | 'currency', value: string) => {
    setFormData(prev => ({
      ...prev,
      salaryRange: {
        ...prev.salaryRange!,
        [field]: field === 'min' || field === 'max' ? parseInt(value) || 0 : value,
      },
    }));
  };

  const handleRequirementsChange = (field: keyof typeof formData.requirements, value: any) => {
    setFormData(prev => ({
      ...prev,
      requirements: {
        ...prev.requirements,
        [field]: value,
      },
    }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.requirements.skills.includes(newSkill.trim())) {
      handleRequirementsChange('skills', [...formData.requirements.skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    handleRequirementsChange('skills', formData.requirements.skills.filter(s => s !== skill));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {mode === 'add' ? 'Create New Job Post' : 'Edit Job Post'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input-field"
                required
                placeholder="e.g., Senior Software Engineer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company *
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="input-field"
                required
                placeholder="Company name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g., Engineering, Design, Marketing"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="input-field"
                required
                placeholder="e.g., San Francisco, CA or Remote"
              />
            </div>
          </div>

          {/* Salary Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Salary Range
            </label>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Currency</label>
                <select
                  value={formData.salaryRange?.currency || 'USD'}
                  onChange={(e) => handleSalaryChange('currency', e.target.value)}
                  className="input-field"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD (C$)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Min Salary</label>
                <input
                  type="number"
                  value={formData.salaryRange?.min || ''}
                  onChange={(e) => handleSalaryChange('min', e.target.value)}
                  className="input-field"
                  placeholder="80000"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Max Salary</label>
                <input
                  type="number"
                  value={formData.salaryRange?.max || ''}
                  onChange={(e) => handleSalaryChange('max', e.target.value)}
                  className="input-field"
                  placeholder="120000"
                />
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Required Skills *
            </label>
            <div className="mb-3">
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.requirements.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full flex items-center"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-2 text-blue-500 hover:text-blue-700"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="input-field flex-1"
                  placeholder="Add a skill (e.g., React, Python, AWS)"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <Button type="button" onClick={addSkill}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Years of Experience *
                </label>
                <input
                  type="number"
                  value={formData.requirements.experience}
                  onChange={(e) => handleRequirementsChange('experience', parseInt(e.target.value) || 0)}
                  className="input-field"
                  required
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Education Requirements
                </label>
                <input
                  type="text"
                  value={formData.requirements.education}
                  onChange={(e) => handleRequirementsChange('education', e.target.value)}
                  className="input-field"
                  placeholder="e.g., Bachelor's degree in Computer Science"
                />
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field min-h-[150px] resize-none"
              required
              placeholder="Describe the role, responsibilities, and what makes your company great..."
              rows={6}
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status *
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="input-field"
              required
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {mode === 'add' ? 'Create Job Post' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};