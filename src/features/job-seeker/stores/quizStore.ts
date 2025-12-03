import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Quiz, QuizQuestion, QuestionType } from '@shared/types';

interface QuizState {
  quizzes: Quiz[];
  currentQuiz: Quiz | null;
  currentQuestionIndex: number;
  userAnswers: Record<number, string | string[]>;
  quizResults: Array<{
    quizId: string;
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    completedAt: string;
  }>;
  isLoading: boolean;
  
  // Actions
  generateQuiz: (topic: string, difficulty: 'easy' | 'medium' | 'hard', numQuestions?: number) => Quiz;
  startQuiz: (quiz: Quiz) => void;
  answerQuestion: (questionIndex: number, answer: string | string[]) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  submitQuiz: () => {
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
  getQuizHistory: () => Array<{
    quizId: string;
    title: string;
    score: number;
    totalQuestions: number;
    completedAt: string;
    topic: string;
  }>;
  getPerformanceByTopic: () => Record<string, {
    totalQuizzes: number;
    avgScore: number;
    bestScore: number;
  }>;
  clearCurrentQuiz: () => void;
}

// Helper function to compare answers
const compareAnswers = (userAnswer: string | string[], correctAnswer: string | string[]): boolean => {
  if (Array.isArray(userAnswer) && Array.isArray(correctAnswer)) {
    return (
      userAnswer.length === correctAnswer.length &&
      userAnswer.every(answer => correctAnswer.includes(answer))
    );
  }
  
  if (typeof userAnswer === 'string' && typeof correctAnswer === 'string') {
    return userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
  }
  
  return false;
};

// Mock question bank
const questionBank: QuizQuestion[] = [
  // JavaScript Questions
  {
    id: '1',
    type: 'mcq',
    question: 'What is the output of `console.log(typeof null)` in JavaScript?',
    options: ['"object"', '"null"', '"undefined"', '"boolean"'],
    correctAnswer: '"object"',
    explanation: 'In JavaScript, typeof null returns "object". This is a known bug in JavaScript that has been preserved for compatibility reasons.',
    difficulty: 'easy',
    topic: 'JavaScript',
  },
  {
    id: '2',
    type: 'mcq',
    question: 'Which method is used to merge two or more arrays in JavaScript?',
    options: ['concat()', 'merge()', 'combine()', 'join()'],
    correctAnswer: 'concat()',
    explanation: 'The concat() method is used to merge two or more arrays.',
    difficulty: 'easy',
    topic: 'JavaScript',
  },
  {
    id: '3',
    type: 'true_false',
    question: 'JavaScript is a single-threaded language.',
    correctAnswer: 'true',
    explanation: 'JavaScript uses a single-threaded event loop model for handling asynchronous operations.',
    difficulty: 'medium',
    topic: 'JavaScript',
  },
  {
    id: '4',
    type: 'coding',
    question: 'Write a function that reverses a string in JavaScript.',
    correctAnswer: 'function reverseString(str) { return str.split("").reverse().join(""); }',
    explanation: 'The function splits the string into an array, reverses the array, and joins it back into a string.',
    difficulty: 'easy',
    topic: 'JavaScript',
  },

  // React Questions
  {
    id: '5',
    type: 'mcq',
    question: 'What is the purpose of React hooks?',
    options: [
      'To handle side effects in functional components',
      'To add state and lifecycle features to functional components',
      'To replace class components entirely',
      'To improve performance of React applications',
    ],
    correctAnswer: 'To add state and lifecycle features to functional components',
    explanation: 'React hooks allow functional components to use state and lifecycle features that were previously only available in class components.',
    difficulty: 'medium',
    topic: 'React',
  },
  {
    id: '6',
    type: 'mcq',
    question: 'What is the virtual DOM in React?',
    options: [
      'A lightweight copy of the real DOM',
      'A database for storing React components',
      'A browser API for faster rendering',
      'A testing framework for React',
    ],
    correctAnswer: 'A lightweight copy of the real DOM',
    explanation: 'The virtual DOM is a lightweight representation of the real DOM that React uses to optimize updates.',
    difficulty: 'easy',
    topic: 'React',
  },
  {
    id: '7',
    type: 'true_false',
    question: 'React components must always return a single JSX element.',
    correctAnswer: 'true',
    explanation: 'React components must return a single parent element, which can be wrapped in a Fragment or div.',
    difficulty: 'easy',
    topic: 'React',
  },

  // TypeScript Questions
  {
    id: '8',
    type: 'mcq',
    question: 'What is the difference between `interface` and `type` in TypeScript?',
    options: [
      'Interfaces can be extended and merged, types cannot',
      'Types can be extended, interfaces cannot',
      'There is no difference',
      'Interfaces are for objects only, types are for everything',
    ],
    correctAnswer: 'Interfaces can be extended and merged, types cannot',
    explanation: 'Interfaces support declaration merging and extension, while type aliases do not.',
    difficulty: 'hard',
    topic: 'TypeScript',
  },
  {
    id: '9',
    type: 'true_false',
    question: 'TypeScript is a superset of JavaScript.',
    correctAnswer: 'true',
    explanation: 'TypeScript extends JavaScript by adding static type definitions.',
    difficulty: 'easy',
    topic: 'TypeScript',
  },

  // Node.js Questions
  {
    id: '10',
    type: 'mcq',
    question: 'What is the purpose of the `require()` function in Node.js?',
    options: [
      'To import modules',
      'To export modules',
      'To handle HTTP requests',
      'To read environment variables',
    ],
    correctAnswer: 'To import modules',
    explanation: 'The require() function is used to import modules in Node.js CommonJS modules.',
    difficulty: 'easy',
    topic: 'Node.js',
  },
  {
    id: '11',
    type: 'coding',
    question: 'Write a simple HTTP server in Node.js that responds with "Hello World".',
    correctAnswer: `const http = require('http');\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, {'Content-Type': 'text/plain'});\n  res.end('Hello World');\n});\nserver.listen(3000);`,
    explanation: 'This creates a basic HTTP server that listens on port 3000 and responds with "Hello World".',
    difficulty: 'medium',
    topic: 'Node.js',
  },

  // System Design Questions
  {
    id: '12',
    type: 'mcq',
    question: 'What is the CAP theorem in system design?',
    options: [
      'A database can only guarantee two of Consistency, Availability, and Partition Tolerance',
      'A system can only be Consistent, Available, or Partition Tolerant',
      'A theorem about cache performance',
      'A principle for API design',
    ],
    correctAnswer: 'A database can only guarantee two of Consistency, Availability, and Partition Tolerance',
    explanation: 'The CAP theorem states that a distributed system can only guarantee two out of three: Consistency, Availability, and Partition Tolerance.',
    difficulty: 'hard',
    topic: 'System Design',
  },
];

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      quizzes: [],
      currentQuiz: null,
      currentQuestionIndex: 0,
      userAnswers: {},
      quizResults: [],
      isLoading: false,
      
      generateQuiz: (topic, difficulty, numQuestions = 5) => {
        const filteredQuestions = questionBank.filter(
          q => q.topic === topic && q.difficulty === difficulty
        );
        
        const selectedQuestions = filteredQuestions
          .sort(() => Math.random() - 0.5)
          .slice(0, numQuestions);
        
        const newQuiz: Quiz = {
          id: Date.now().toString(),
          title: `${topic} ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Quiz`,
          description: `Test your ${topic} knowledge with ${difficulty} level questions`,
          questions: selectedQuestions,
          difficulty,
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          quizzes: [...state.quizzes, newQuiz],
        }));
        
        return newQuiz;
      },
      
      startQuiz: (quiz) => {
        set({
          currentQuiz: quiz,
          currentQuestionIndex: 0,
          userAnswers: {},
        });
      },
      
      answerQuestion: (questionIndex, answer) => {
        set((state) => ({
          userAnswers: {
            ...state.userAnswers,
            [questionIndex]: answer,
          },
        }));
      },
      
      nextQuestion: () => {
        set((state) => ({
          currentQuestionIndex: Math.min(
            state.currentQuestionIndex + 1,
            (state.currentQuiz?.questions.length || 1) - 1
          ),
        }));
      },
      
      previousQuestion: () => {
        set((state) => ({
          currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
        }));
      },
      
      submitQuiz: () => {
        const state = get();
        const { currentQuiz, userAnswers } = state;
        
        if (!currentQuiz) throw new Error('No active quiz');
        
        let correctAnswers = 0;
        const results = currentQuiz.questions.map((question, index) => {
          const userAnswer = userAnswers[index];
          const isCorrect = compareAnswers(userAnswer, question.correctAnswer);
          
          if (isCorrect) correctAnswers++;
          
          return {
            question: question.question,
            userAnswer: userAnswer || 'No answer',
            correctAnswer: question.correctAnswer,
            isCorrect,
            explanation: question.explanation,
          };
        });
        
        const score = Math.round((correctAnswers / currentQuiz.questions.length) * 100);
        
        const result = {
          quizId: currentQuiz.id,
          score,
          totalQuestions: currentQuiz.questions.length,
          correctAnswers,
          completedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          quizResults: [...state.quizResults, result],
          currentQuiz: null,
          currentQuestionIndex: 0,
          userAnswers: {},
        }));
        
        return {
          score,
          correctAnswers,
          totalQuestions: currentQuiz.questions.length,
          results,
        };
      },
      
      getQuizHistory: () => {
        const { quizResults, quizzes } = get();
        
        return quizResults.map(result => {
          const quiz = quizzes.find(q => q.id === result.quizId);
          return {
            quizId: result.quizId,
            title: quiz?.title || 'Unknown Quiz',
            score: result.score,
            totalQuestions: result.totalQuestions,
            completedAt: result.completedAt,
            topic: quiz?.questions[0]?.topic || 'General',
          };
        }).sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
      },
      
      getPerformanceByTopic: () => {
        const { quizResults, quizzes } = get();
        const performance: Record<string, {
          totalQuizzes: number;
          avgScore: number;
          bestScore: number;
        }> = {};
        
        quizResults.forEach(result => {
          const quiz = quizzes.find(q => q.id === result.quizId);
          const topic = quiz?.questions[0]?.topic || 'General';
          
          if (!performance[topic]) {
            performance[topic] = {
              totalQuizzes: 0,
              avgScore: 0,
              bestScore: 0,
            };
          }
          
          performance[topic].totalQuizzes++;
          performance[topic].avgScore = 
            (performance[topic].avgScore * (performance[topic].totalQuizzes - 1) + result.score) / 
            performance[topic].totalQuizzes;
          performance[topic].bestScore = Math.max(performance[topic].bestScore, result.score);
        });
        
        return performance;
      },
      
      clearCurrentQuiz: () => {
        set({
          currentQuiz: null,
          currentQuestionIndex: 0,
          userAnswers: {},
        });
      },
    }),
    {
      name: 'quiz-storage',
    }
  )
);