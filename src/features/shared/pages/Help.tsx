import React, { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  BookOpen, 
  MessageSquare, 
  Video, 
  Mail, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { Card } from '@shared/components/Card';
import { Button } from '@shared/components/Button';

const faqs = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'How do I switch between Job Seeker and Job Creator modes?',
        a: 'Log out from your current mode and you will be redirected to the mode selection page where you can choose your desired mode.',
      },
      {
        q: 'What are the demo credentials?',
        a: 'Job Seeker: jobseeker@example.com / demo123 | Job Creator: recruiter@example.com / demo123',
      },
      {
        q: 'How do I upload my resume?',
        a: 'Navigate to the Resumes page in Job Seeker mode and click "Upload Resume". You can drag and drop PDF files or browse your computer.',
      },
    ],
  },
  {
    category: 'Job Seeker Features',
    questions: [
      {
        q: 'How does the AI Resume Analysis work?',
        a: 'Our AI analyzes your resume against job descriptions to provide compatibility scores, skill gap analysis, and improvement suggestions.',
      },
      {
        q: 'Can I track multiple job applications?',
        a: 'Yes, use the Job Applications page to add, track, and update the status of all your job applications.',
      },
      {
        q: 'What is the Skills Quiz for?',
        a: 'The quiz helps you assess your skills, identify knowledge gaps, and provides personalized learning recommendations.',
      },
    ],
  },
  {
    category: 'Job Creator Features',
    questions: [
      {
        q: 'How do I create a job post?',
        a: 'Navigate to Job Posts page and click "Create Job Post". Fill in the details including title, description, requirements, and salary range.',
      },
      {
        q: 'How does AI Applicant Matching work?',
        a: 'Our AI analyzes applicant resumes against your job requirements and provides match scores based on skills, experience, and education.',
      },
      {
        q: 'Can I bulk manage applicants?',
        a: 'Yes, use the bulk actions feature to shortlist, reject, or message multiple applicants at once.',
      },
    ],
  },
  {
    category: 'Account & Settings',
    questions: [
      {
        q: 'How do I change my notification preferences?',
        a: 'Go to Settings → Notifications to customize which notifications you receive via email and push notifications.',
      },
      {
        q: 'Can I export my data?',
        a: 'Yes, in Settings → Data Management, you can export all your data in JSON format for backup purposes.',
      },
      {
        q: 'How do I delete my account?',
        a: 'Go to Settings → Data Management and click "Delete Account". Note: This action is permanent and cannot be undone.',
      },
    ],
  },
];

const resources = [
  {
    title: 'Documentation',
    description: 'Complete user guides and API documentation',
    icon: BookOpen,
    link: '#',
  },
  {
    title: 'Video Tutorials',
    description: 'Step-by-step video guides for all features',
    icon: Video,
    link: '#',
  },
  {
    title: 'Community Forum',
    description: 'Connect with other users and get help',
    icon: MessageSquare,
    link: '#',
  },
  {
    title: 'Contact Support',
    description: 'Get direct help from our support team',
    icon: Mail,
    link: '#',
  },
];

export const Help: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Getting Started');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredFAQs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Help & Support</h1>
          <p className="text-gray-600">Get help and learn how to use Career Compass</p>
        </div>
      </div>

      {/* Search */}
      <Card>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for help articles, FAQs, or documentation..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
      </Card>

      {/* Quick Resources */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <div 
                  className="p-6"
                  onClick={() => window.open(resource.link, '_blank')}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
                  <div className="flex items-center text-blue-600 text-sm font-medium">
                    <span>Learn more</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* FAQ Sections */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {filteredFAQs.map((category) => (
            <Card key={category.category}>
              <button
                onClick={() => setExpandedCategory(
                  expandedCategory === category.category ? null : category.category
                )}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <div className="flex items-center">
                  <HelpCircle className="w-5 h-5 text-blue-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    {category.category}
                  </h3>
                </div>
                <ChevronRight
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    expandedCategory === category.category ? 'rotate-90' : ''
                  }`}
                />
              </button>
              
              {expandedCategory === category.category && (
                <div className="px-6 pb-6 space-y-4">
                  {category.questions.map((faq, index) => (
                    <div key={index} className="border-t border-gray-200 pt-4 first:border-t-0 first:pt-0">
                      <h4 className="font-medium text-gray-900 mb-2">{faq.q}</h4>
                      <p className="text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <Card>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Still need help?</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Our support team is here to help you with any questions or issues you might have.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button>
              <Mail className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
            <Button variant="outline">
              <MessageSquare className="w-4 h-4 mr-2" />
              Live Chat
            </Button>
          </div>
        </div>
      </Card>

      {/* Getting Started Guide */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🚀 Quick Start Guide</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="font-bold text-blue-600">1</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Choose Your Mode</h4>
                <p className="text-gray-600">Select Job Seeker if you're looking for jobs, or Job Creator if you're hiring.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="font-bold text-blue-600">2</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Set Up Your Profile</h4>
                <p className="text-gray-600">Complete your profile with your skills, experience, and preferences.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="font-bold text-blue-600">3</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Explore Features</h4>
                <p className="text-gray-600">
                  {`Job Seekers: Track applications, analyze resumes, take skills quizzes.
                  Job Creators: Post jobs, review applicants, use AI matching.`}
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <span className="font-bold text-blue-600">4</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Use Analytics</h4>
                <p className="text-gray-600">Track your progress with detailed analytics and AI-powered insights.</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};