import React from 'react';
import { X, Trophy, Target, TrendingUp, BookOpen } from 'lucide-react';
import { Button } from '@shared/components/Button';

interface QuizResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  results: {
    score: number;
    correctAnswers: number;
    totalQuestions: number;
    results: Array<{
      question: string;
      userAnswer: string | string[];
      correctAnswer: string | string[];
      isCorrect: boolean;
      explanation?: string;
    }>;
  };
  topic: string;
}

export const QuizResultsModal: React.FC<QuizResultsModalProps> = ({
  isOpen,
  onClose,
  results,
  topic,
}) => {
  if (!isOpen) return null;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 90) return 'Excellent! You mastered this topic! 🎉';
    if (score >= 80) return 'Great job! You have a strong understanding. 👍';
    if (score >= 70) return 'Good work! Keep practicing to improve. 💪';
    if (score >= 60) return 'Not bad! Review the concepts and try again. 📚';
    return 'Keep learning! Review the material and practice more. 🧠';
  };

  const getRecommendations = (score: number) => {
    const recommendations = [];
    
    if (score < 70) {
      recommendations.push(
        `Review ${topic} fundamentals`,
        'Practice with more coding exercises',
        'Take the quiz again after studying'
      );
    } else if (score < 90) {
      recommendations.push(
        `Explore advanced ${topic} concepts`,
        'Build a small project using these concepts',
        'Help others learn by explaining the concepts'
      );
    } else {
      recommendations.push(
        'Challenge yourself with harder difficulty',
        'Apply your knowledge to real projects',
        'Consider mentoring others in this topic'
      );
    }
    
    return recommendations;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Quiz Results</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Score Summary */}
          <div className="text-center">
            <div className="inline-flex flex-col items-center">
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(results.score)}`}>
                {results.score}%
              </div>
              <div className="text-lg text-gray-600 mb-2">
                {results.correctAnswers} out of {results.totalQuestions} correct
              </div>
              <div className="text-gray-700 mb-6">{getScoreMessage(results.score)}</div>
              
              <div className="w-64 h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    results.score >= 80 ? 'bg-green-500' :
                    results.score >= 60 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${results.score}%` }}
                />
              </div>
            </div>
          </div>

          {/* Performance Breakdown */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-blue-600" />
              Performance Breakdown
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-600">Accuracy</div>
                  <div className="text-lg font-bold text-gray-900">{results.score}%</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${results.score}%` }}
                  />
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-600">Correct Answers</div>
                  <div className="text-lg font-bold text-gray-900">{results.correctAnswers}</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(results.correctAnswers / results.totalQuestions) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-600">Completion Time</div>
                  <div className="text-lg font-bold text-gray-900">--:--</div>
                </div>
                <div className="text-xs text-gray-500">Time tracking coming soon</div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
              Recommendations
            </h3>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <ul className="space-y-2">
                {getRecommendations(results.score).map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Question Review */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-purple-600" />
              Question Review
            </h3>
            
            <div className="space-y-4">
              {results.results.map((result, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    result.isCorrect
                      ? 'bg-green-50 border-green-200'
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                        result.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {result.isCorrect ? '✓' : '✗'}
                      </div>
                      <h4 className="font-medium text-gray-900">
                        Question {index + 1}
                      </h4>
                    </div>
                    <div className="text-sm text-gray-500">
                      {result.isCorrect ? 'Correct' : 'Incorrect'}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-2 ml-9">{result.question}</p>
                  
                  {!result.isCorrect && (
                    <div className="ml-9 space-y-2 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Your answer:</span>
                        <span className="ml-2 text-red-600">
                          {Array.isArray(result.userAnswer) 
                            ? result.userAnswer.join(', ')
                            : result.userAnswer}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Correct answer:</span>
                        <span className="ml-2 text-green-600">
                          {Array.isArray(result.correctAnswer)
                            ? result.correctAnswer.join(', ')
                            : result.correctAnswer}
                        </span>
                      </div>
                    </div>
                  )}
                  
                  {result.explanation && (
                    <div className="mt-2 ml-9 text-sm text-gray-600">
                      <span className="font-medium">Explanation: </span>
                      {result.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center space-x-3 pt-6 border-t border-gray-200">
            <Button variant="secondary" onClick={onClose}>
              Back to Quizzes
            </Button>
            <Button>
              <Trophy className="w-4 h-4 mr-2" />
              Save Results
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};