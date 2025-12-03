import React, { useState } from 'react';
import { 
  Brain, 
  Plus, 
  Clock, 
  TrendingUp, 
  Award, 
  BookOpen,
  ArrowLeft,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { QuizCard } from '../components/quiz/QuizCard';
import { Question } from '../components/quiz/Questions';
import { QuizResultsModal } from '../components/quiz/QuizResultsModal';
import { useQuizStore } from '../stores/quizStore';
import { Quiz } from '@shared/types';
import { Button } from '@shared/components/Button';
import { Card } from '@shared/components/Card';
import toast from 'react-hot-toast';

const topics = [
  { id: 'JavaScript', name: 'JavaScript', icon: '💛', description: 'Core JavaScript concepts and modern ES6+ features' },
  { id: 'React', name: 'React', icon: '⚛️', description: 'React hooks, components, state management' },
  { id: 'TypeScript', name: 'TypeScript', icon: '🔷', description: 'Type system, interfaces, generics' },
  { id: 'Node.js', name: 'Node.js', icon: '🟢', description: 'Backend development with Node.js' },
  { id: 'System Design', name: 'System Design', icon: '🏗️', description: 'Architecture patterns, scalability, databases' },
  { id: 'Algorithms', name: 'Algorithms', icon: '🧮', description: 'Data structures and algorithm problems' },
];

const difficulties = [
  { id: 'easy', name: 'Easy', description: 'Basic concepts and fundamentals' },
  { id: 'medium', name: 'Medium', description: 'Intermediate concepts and practical applications' },
  { id: 'hard', name: 'Hard', description: 'Advanced topics and complex scenarios' },
];

export const QuizPage: React.FC = () => {
  const { 
    quizzes, 
    currentQuiz, 
    currentQuestionIndex, 
    userAnswers, 
    quizResults,
    generateQuiz, 
    startQuiz, 
    answerQuestion, 
    nextQuestion, 
    previousQuestion, 
    submitQuiz,
    getQuizHistory,
    getPerformanceByTopic,
    clearCurrentQuiz,
  } = useQuizStore();
  
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('medium');
  const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);
  const [quizResultsData, setQuizResultsData] = useState<any>(null);

  const quizHistory = getQuizHistory();
  const performanceByTopic = getPerformanceByTopic();

  const handleGenerateQuiz = () => {
    if (!selectedTopic) {
      toast.error('Please select a topic');
      return;
    }

    const newQuiz = generateQuiz(selectedTopic, selectedDifficulty as any, 5);
    startQuiz(newQuiz);
    toast.success(`Generated ${selectedDifficulty} ${selectedTopic} quiz!`);
  };

  const handleAnswer = (answer: string | string[]) => {
    answerQuestion(currentQuestionIndex, answer);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < (currentQuiz?.questions.length || 0) - 1) {
      nextQuestion();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      previousQuestion();
    }
  };

  const handleSubmitQuiz = () => {
    try {
      const results = submitQuiz();
      setQuizResultsData(results);
      setIsResultsModalOpen(true);
      toast.success('Quiz submitted! Check your results.');
    } catch (error) {
      toast.error('Failed to submit quiz');
    }
  };

  const handleCloseQuiz = () => {
    clearCurrentQuiz();
  };

  const currentQuestion = currentQuiz?.questions[currentQuestionIndex];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Skills Quiz</h1>
          <p className="text-gray-600">Test and improve your skills with AI-powered quizzes</p>
        </div>
        
        {currentQuiz && (
          <Button variant="secondary" onClick={handleCloseQuiz}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Quizzes
          </Button>
        )}
      </div>

      {currentQuiz ? (
        /* Quiz Interface */
        <Card className="p-6">
          {/* Quiz Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{currentQuiz.title}</h2>
                <p className="text-gray-600">{currentQuiz.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600">Time: --:--</span>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100}%` 
                }}
              />
            </div>
            
            <div className="flex justify-between text-sm text-gray-600">
              <span>Question {currentQuestionIndex + 1} of {currentQuiz.questions.length}</span>
              <span>{Math.round(((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100)}% Complete</span>
            </div>
          </div>

          {/* Current Question */}
          {currentQuestion && (
            <Question
              question={currentQuestion}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={currentQuiz.questions.length}
              userAnswer={userAnswers[currentQuestionIndex]}
              onAnswer={handleAnswer}
            />
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <div>
              {currentQuestionIndex > 0 && (
                <Button variant="secondary" onClick={handlePreviousQuestion}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              )}
            </div>
            
            <div className="flex space-x-3">
              {currentQuestionIndex < currentQuiz.questions.length - 1 ? (
                <Button onClick={handleNextQuestion}>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmitQuiz}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Submit Quiz
                </Button>
              )}
            </div>
          </div>
        </Card>
      ) : (
        /* Quiz Selection Interface */
        <>
          {/* Generate New Quiz */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Generate New Quiz</h2>
            
            <div className="space-y-6">
              {/* Topic Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Topic *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {topics.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        selectedTopic === topic.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        <span className="text-2xl mr-3">{topic.icon}</span>
                        <span className="font-medium text-gray-900">{topic.name}</span>
                      </div>
                      <p className="text-sm text-gray-600">{topic.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Difficulty
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {difficulties.map((difficulty) => (
                    <button
                      key={difficulty.id}
                      onClick={() => setSelectedDifficulty(difficulty.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-center ${
                        selectedDifficulty === difficulty.id
                          ? difficulty.id === 'easy' ? 'border-green-500 bg-green-50' :
                            difficulty.id === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                            'border-red-500 bg-red-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-gray-900 mb-1">{difficulty.name}</div>
                      <p className="text-xs text-gray-600">{difficulty.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <div className="flex justify-center">
                <Button
                  onClick={handleGenerateQuiz}
                  disabled={!selectedTopic}
                  size="lg"
                >
                  <Brain className="w-5 h-5 mr-2" />
                  Generate Quiz (5 Questions)
                </Button>
              </div>
            </div>
          </Card>

          {/* Available Quizzes */}
          {quizzes.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Quizzes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quizzes.map((quiz) => {
                  const topic = quiz.questions[0]?.topic || 'General';
                  const bestResult = quizResults
                    .filter(r => r.quizId === quiz.id)
                    .sort((a, b) => b.score - a.score)[0];
                  
                  return (
                    <QuizCard
                      key={quiz.id}
                      quiz={quiz}
                      onStart={startQuiz}
                      bestScore={bestResult?.score}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Quiz History & Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Quiz History */}
            {quizHistory.length > 0 && (
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                  Recent Quiz History
                </h3>
                
                <div className="space-y-3">
                  {quizHistory.slice(0, 5).map((history, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                    >
                      <div>
                        <div className="font-medium text-gray-900">{history.title}</div>
                        <div className="text-sm text-gray-600">
                          {new Date(history.completedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${
                          history.score >= 80 ? 'text-green-600' :
                          history.score >= 60 ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {history.score}%
                        </div>
                        <div className="text-xs text-gray-500">
                          Score: {history.score}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Performance by Topic */}
            {Object.keys(performanceByTopic).length > 0 && (
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Award className="w-5 h-5 mr-2 text-yellow-600" />
                  Performance by Topic
                </h3>
                
                <div className="space-y-4">
                  {Object.entries(performanceByTopic).map(([topic, stats]) => (
                    <div key={topic} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-900">{topic}</span>
                        <span className="text-gray-600">
                          Avg: {Math.round(stats.avgScore)}% | Best: {stats.bestScore}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${stats.avgScore}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500">
                        {stats.totalQuizzes} quiz{stats.totalQuizzes !== 1 ? 'zes' : ''} taken
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Tips Section */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🎯 Quiz Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">For Better Results</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Take quizzes regularly to reinforce learning
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Review explanations for incorrect answers
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Start with easy quizzes and progress to harder ones
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Focus on your weak topics based on performance data
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Learning Strategy</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">ℹ</span>
                    Use quizzes to identify knowledge gaps
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">ℹ</span>
                    Combine quizzes with hands-on coding practice
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">ℹ</span>
                    Track your progress over time
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">ℹ</span>
                    Share quiz results to get targeted learning resources
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </>
      )}

      {/* Results Modal */}
      {quizResultsData && (
        <QuizResultsModal
          isOpen={isResultsModalOpen}
          onClose={() => setIsResultsModalOpen(false)}
          results={quizResultsData}
          topic={selectedTopic}
        />
      )}
    </div>
  );
};