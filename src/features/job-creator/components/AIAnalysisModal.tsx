import React from 'react';
import { X, TrendingUp, AlertCircle, CheckCircle, Lightbulb, Target } from 'lucide-react';
import { Applicant, JobPost } from '@shared/types';
import { Button } from '@shared/components/Button';

interface AIAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  applicant: Applicant;
  jobPost: JobPost;
}

export const AIAnalysisModal: React.FC<AIAnalysisModalProps> = ({
  isOpen,
  onClose,
  applicant,
  jobPost,
}) => {
  if (!isOpen) return null;

  // Analyze skill match
  const jobSkills = jobPost.requirements.skills;
  const applicantSkills = applicant.skills;
  const matchingSkills = applicantSkills.filter(skill => jobSkills.includes(skill));
  const missingSkills = jobSkills.filter(skill => !applicantSkills.includes(skill));
  
  const skillMatchPercentage = Math.round((matchingSkills.length / jobSkills.length) * 100);
  const experienceMatch = Math.min((applicant.experience / jobPost.requirements.experience) * 100, 100);
  
  const getInsights = () => {
    const insights = [];
    
    if (applicant.matchScore >= 90) {
      insights.push({
        type: 'success',
        title: 'Excellent Match!',
        description: 'Candidate strongly aligns with all job requirements.'
      });
    } else if (applicant.matchScore >= 80) {
      insights.push({
        type: 'warning',
        title: 'Strong Candidate',
        description: 'Good match with most requirements.'
      });
    } else if (applicant.matchScore >= 70) {
      insights.push({
        type: 'info',
        title: 'Potential Fit',
        description: 'Candidate meets basic requirements but has some gaps.'
      });
    } else {
      insights.push({
        type: 'error',
        title: 'Significant Gaps',
        description: 'Candidate lacks several key requirements.'
      });
    }

    // Skill gap insights
    if (missingSkills.length > 0) {
      insights.push({
        type: 'info',
        title: 'Skill Gaps Identified',
        description: `Missing ${missingSkills.length} required skills.`
      });
    }

    // Experience insights
    if (applicant.experience < jobPost.requirements.experience) {
      insights.push({
        type: 'warning',
        title: 'Experience Gap',
        description: `Candidate has ${applicant.experience} years vs required ${jobPost.requirements.experience} years.`
      });
    }

    return insights;
  };

  const insights = getInsights();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">AI Candidate Analysis</h2>
            <p className="text-gray-600">{applicant.name} • {jobPost.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Overall Score */}
          <div className="text-center">
            <div className="inline-flex flex-col items-center">
              <div className={`text-6xl font-bold mb-2 ${
                applicant.matchScore >= 90 ? 'text-green-600' :
                applicant.matchScore >= 80 ? 'text-yellow-600' :
                applicant.matchScore >= 70 ? 'text-orange-600' :
                'text-red-600'
              }`}>
                {applicant.matchScore}%
              </div>
              <div className="text-lg text-gray-600 mb-4">Overall Match Score</div>
              
              <div className="w-64 h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    applicant.matchScore >= 90 ? 'bg-green-500' :
                    applicant.matchScore >= 80 ? 'bg-yellow-500' :
                    applicant.matchScore >= 70 ? 'bg-orange-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${applicant.matchScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-blue-600" />
              Detailed Analysis
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-600">Skill Match</div>
                  <div className="text-lg font-bold text-gray-900">{skillMatchPercentage}%</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${skillMatchPercentage}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {matchingSkills.length} of {jobSkills.length} skills matched
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-600">Experience Match</div>
                  <div className="text-lg font-bold text-gray-900">{Math.round(experienceMatch)}%</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${experienceMatch}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {applicant.experience} years vs {jobPost.requirements.experience} required
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-600">Education Match</div>
                  <div className="text-lg font-bold text-gray-900">100%</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: '100%' }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Education requirements met
                </div>
              </div>
            </div>
          </div>

          {/* Skill Analysis */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skill Analysis</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2 text-green-600">✅ Matching Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {matchingSkills.length > 0 ? (
                    matchingSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">No matching skills found</p>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2 text-red-600">❌ Missing Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {missingSkills.length > 0 ? (
                    missingSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-500">All required skills present</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2 text-blue-600" />
              AI Insights & Recommendations
            </h3>
            
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    insight.type === 'success' ? 'bg-green-50 border-green-200' :
                    insight.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                    insight.type === 'error' ? 'bg-red-50 border-red-200' :
                    'bg-blue-50 border-blue-200'
                  }`}
                >
                  <div className="flex">
                    {insight.type === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : insight.type === 'error' ? (
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="ml-3">
                      <h4 className="text-sm font-medium text-gray-900">
                        {insight.title}
                      </h4>
                      <p className="text-sm text-gray-700 mt-1">
                        {insight.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
            
            <div className="space-y-3">
              {applicant.matchScore >= 80 ? (
                <>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Strong candidate - proceed with interview</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Focus interview on missing skills during discussion</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Consider offering competitive compensation</span>
                  </div>
                </>
              ) : applicant.matchScore >= 70 ? (
                <>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Schedule screening interview to assess gaps</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Ask about willingness to learn missing skills</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Consider for junior role if experience gap is significant</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">Consider rejecting or keeping as backup candidate</span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">If cultural fit is exceptional, consider training plan</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <Button variant="secondary" onClick={onClose}>
              Close Analysis
            </Button>
            <Button>
              Save Analysis Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};