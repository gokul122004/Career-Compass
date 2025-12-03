import React, { useState } from 'react';
import { X, TrendingUp, AlertCircle, CheckCircle, Lightbulb } from 'lucide-react';
import { Resume } from '@shared/types';
import { Button } from '@shared/components/Button';

interface AIAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  resume: Resume | null;
}

export const AIAnalysisModal: React.FC<AIAnalysisModalProps> = ({ 
  isOpen, 
  onClose, 
  resume 
}) => {
  const [jobDescription, setJobDescription] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeCompatibility = () => {
    if (!jobDescription.trim()) {
      alert('Please enter a job description');
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      // Mock analysis based on keyword matching
      const keywords = [
        'react', 'typescript', 'javascript', 'node', 'aws', 'docker',
        'kubernetes', 'api', 'rest', 'graphql', 'mongodb', 'postgresql'
      ];
      
      const jobText = jobDescription.toLowerCase();
      const matches = keywords.filter(keyword => jobText.includes(keyword));
      const baseScore = Math.min(Math.round((matches.length / keywords.length) * 100), 95);
      
      // Add some randomness for realism
      const finalScore = Math.min(baseScore + Math.floor(Math.random() * 10), 100);
      
      setScore(finalScore);
      setIsAnalyzing(false);
    }, 2000);
  };

  const getAnalysisInsights = () => {
    if (score === null) return [];
    
    const insights = [];
    
    if (score >= 90) {
      insights.push({
        type: 'success',
        title: 'Excellent Match!',
        description: 'Your resume strongly aligns with the job requirements.'
      });
    } else if (score >= 70) {
      insights.push({
        type: 'warning',
        title: 'Good Match',
        description: 'Your resume matches most requirements but could be improved.'
      });
    } else {
      insights.push({
        type: 'error',
        title: 'Needs Improvement',
        description: 'Significant gaps exist between your resume and job requirements.'
      });
    }

    // Add skill gap insights
    if (score < 85) {
      insights.push({
        type: 'info',
        title: 'Skill Gaps Identified',
        description: 'Consider adding experience with cloud technologies and containerization.'
      });
    }

    // Add keyword optimization
    insights.push({
      type: 'info',
      title: 'Keyword Optimization',
      description: 'Add more industry-specific keywords to improve ATS compatibility.'
    });

    return insights;
  };

  if (!isOpen || !resume) return null;

  const insights = getAnalysisInsights();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">AI Resume Analysis</h2>
            <p className="text-gray-600">{resume.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Job Description Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Enter Job Description for Analysis *
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="input-field min-h-[150px] resize-none"
              placeholder="Paste the job description here to analyze compatibility..."
              rows={6}
            />
            <div className="flex justify-end mt-2">
              <Button
                onClick={analyzeCompatibility}
                loading={isAnalyzing}
                disabled={!jobDescription.trim() || isAnalyzing}
              >
                Analyze Compatibility
              </Button>
            </div>
          </div>

          {/* Results */}
          {score !== null && (
            <>
              {/* Score Display */}
              <div className="text-center">
                <div className="inline-flex flex-col items-center">
                  <div className="text-5xl font-bold text-gray-900 mb-2">{score}%</div>
                  <div className="text-gray-600 mb-4">Compatibility Score</div>
                  <div className="w-64 h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${
                        score >= 90 ? 'bg-green-500' :
                        score >= 70 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Insights */}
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

              {/* Actionable Recommendations */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Actionable Recommendations
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">📝 Update Resume</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Add 3-5 more relevant technical skills</li>
                      <li>• Include quantifiable achievements</li>
                      <li>• Optimize for ATS with keywords</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">🎯 Targeted Applications</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Focus on roles requiring React & TypeScript</li>
                      <li>• Highlight your Node.js experience</li>
                      <li>• Emphasize full-stack capabilities</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">📚 Skill Development</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Learn AWS certification (3-4 weeks)</li>
                      <li>• Practice system design interviews</li>
                      <li>• Complete Docker/Kubernetes course</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">💼 Interview Prep</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Prepare React technical interview answers</li>
                      <li>• Practice behavioral questions</li>
                      <li>• Review data structures & algorithms</li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Close
            </Button>
            {score !== null && (
              <Button>
                Save Analysis Report
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};