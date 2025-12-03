import React from 'react';
import { Brain, Clock, Target, Award } from 'lucide-react';
import { Quiz } from '@shared/types';
import { Button } from '@shared/components/Button';

interface QuizCardProps {
  quiz: Quiz;
  onStart: (quiz: Quiz) => void;
  bestScore?: number;
}

const difficultyColors = {
  easy: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  hard: 'bg-red-100 text-red-800',
};

const difficultyLabels = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

export const QuizCard: React.FC<QuizCardProps> = ({ quiz, onStart, bestScore }) => {
  const topic = quiz.questions[0]?.topic || 'General';
  const timeEstimate = quiz.questions.length * 1.5; // 1.5 minutes per question

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{quiz.title}</h3>
            <p className="text-sm text-gray-600">{quiz.description}</p>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[quiz.difficulty]}`}>
          {difficultyLabels[quiz.difficulty]}
        </div>
      </div>
      
      {/* Quiz Info */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{quiz.questions.length}</div>
          <div className="text-sm text-gray-600">Questions</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{timeEstimate}</div>
          <div className="text-sm text-gray-600">Minutes</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{topic}</div>
          <div className="text-sm text-gray-600">Topic</div>
        </div>
      </div>
      
      {/* Best Score */}
      {bestScore !== undefined && (
        <div className="mb-6 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Award className="w-4 h-4 text-yellow-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Your Best Score</span>
            </div>
            <div className="text-lg font-bold text-gray-900">{bestScore}%</div>
          </div>
        </div>
      )}
      
      {/* Action Button */}
      <Button
        onClick={() => onStart(quiz)}
        className="w-full"
      >
        Start Quiz
      </Button>
    </div>
  );
};