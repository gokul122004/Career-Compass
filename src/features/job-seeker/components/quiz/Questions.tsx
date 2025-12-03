import React, { useState } from 'react';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { QuizQuestion, QuestionType } from '@shared/types';

interface QuestionProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  userAnswer?: string | string[];
  onAnswer: (answer: string | string[]) => void;
  showResult?: boolean;
}

export const Question: React.FC<QuestionProps> = ({
  question,
  questionNumber,
  totalQuestions,
  userAnswer,
  onAnswer,
  showResult = false,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>(
    Array.isArray(userAnswer) ? userAnswer : userAnswer ? [userAnswer] : []
  );

  const handleOptionSelect = (option: string) => {
    if (question.type === 'mcq') {
      onAnswer(option);
      setSelectedOptions([option]);
    } else if (question.type === 'true_false') {
      onAnswer(option);
      setSelectedOptions([option]);
    }
  };

  const handleMultipleSelect = (option: string) => {
    const newSelected = selectedOptions.includes(option)
      ? selectedOptions.filter(o => o !== option)
      : [...selectedOptions, option];
    
    setSelectedOptions(newSelected);
    onAnswer(newSelected);
  };

  const isCorrect = (option: string) => {
    if (!showResult || !userAnswer) return false;
    
    if (Array.isArray(question.correctAnswer)) {
      return question.correctAnswer.includes(option);
    }
    
    return question.correctAnswer === option;
  };

  const isSelected = (option: string) => {
    if (Array.isArray(userAnswer)) {
      return userAnswer.includes(option);
    }
    return userAnswer === option;
  };

  const getOptionStyle = (option: string) => {
    if (!showResult) {
      return isSelected(option)
        ? 'border-blue-500 bg-blue-50'
        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50';
    }

    if (isCorrect(option)) {
      return 'border-green-500 bg-green-50';
    } else if (isSelected(option) && !isCorrect(option)) {
      return 'border-red-500 bg-red-50';
    }
    
    return 'border-gray-200';
  };

  const getOptionIcon = (option: string) => {
    if (!showResult) return null;
    
    if (isCorrect(option)) {
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    } else if (isSelected(option) && !isCorrect(option)) {
      return <XCircle className="w-5 h-5 text-red-500" />;
    }
    
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-500">
              Question {questionNumber} of {totalQuestions}
            </span>
            <span className={`px-2 py-1 text-xs rounded-full ${
              question.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
            </span>
          </div>
          <span className="text-sm font-medium text-gray-500">{question.topic}</span>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900">{question.question}</h3>
      </div>

      {/* Question Type */}
      <div className="text-sm text-gray-600 mb-4">
        {question.type === 'mcq' && 'Multiple Choice (Select one)'}
        {question.type === 'true_false' && 'True or False'}
        {question.type === 'coding' && 'Coding Challenge'}
      </div>

      {/* Options */}
      {question.type === 'mcq' && question.options && (
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(option)}
              disabled={showResult}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${getOptionStyle(option)} flex items-center justify-between`}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center mr-3">
                  <span className="font-medium text-gray-700">
                    {String.fromCharCode(65 + index)}
                  </span>
                </div>
                <span className="text-gray-900">{option}</span>
              </div>
              {getOptionIcon(option)}
            </button>
          ))}
        </div>
      )}

      {/* True/False Options */}
      {question.type === 'true_false' && (
        <div className="grid grid-cols-2 gap-4">
          {['true', 'false'].map((option) => (
            <button
              key={option}
              onClick={() => handleOptionSelect(option)}
              disabled={showResult}
              className={`w-full p-6 text-center rounded-lg border-2 transition-all ${getOptionStyle(option)} flex flex-col items-center justify-center`}
            >
              <span className="text-lg font-semibold text-gray-900">
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </span>
              {getOptionIcon(option)}
            </button>
          ))}
        </div>
      )}

      {/* Coding Challenge */}
      {question.type === 'coding' && (
        <div className="space-y-4">
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
            <pre>
              <code>
                {showResult && question.correctAnswer ? question.correctAnswer : '// Write your solution here'}
              </code>
            </pre>
          </div>
          
          {!showResult && (
            <textarea
              placeholder="Write your solution here..."
              className="w-full h-40 p-4 border border-gray-300 rounded-lg font-mono text-sm"
              value={typeof userAnswer === 'string' ? userAnswer : ''}
              onChange={(e) => onAnswer(e.target.value)}
            />
          )}
        </div>
      )}

      {/* Explanation */}
      {showResult && question.explanation && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start">
            <HelpCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">Explanation</h4>
              <p className="text-blue-800">{question.explanation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};