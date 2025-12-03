import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Briefcase, 
  FileText, 
  BarChart3, 
  HelpCircle,
  Users,
  ClipboardList,
  Brain,
  Settings
} from 'lucide-react';
import { useAuthStore } from '@auth/stores/authStore';

const jobSeekerNav = [
  { path: '/job-seeker/dashboard', label: 'Dashboard', icon: Home },
  { path: '/job-seeker/jobs', label: 'Job Applications', icon: Briefcase },
  { path: '/job-seeker/resumes', label: 'Resumes', icon: FileText },
  { path: '/job-seeker/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/job-seeker/quiz', label: 'Skills Quiz', icon: Brain },
  { path: '/settings', label: 'Settings', icon: Settings },
  { path: '/help', label: 'Help', icon: HelpCircle },
];

const jobCreatorNav = [
  { path: '/job-creator/dashboard', label: 'Dashboard', icon: Home },
  { path: '/job-creator/jobs', label: 'Job Posts', icon: ClipboardList },
  { path: '/job-creator/applicants', label: 'Applicants', icon: Users },
  { path: '/job-creator/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
  { path: '/help', label: 'Help', icon: HelpCircle },
];

export const Sidebar: React.FC = () => {
  const { user } = useAuthStore();
  const navItems = user?.role === 'job-seeker' ? jobSeekerNav : jobCreatorNav;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen sticky top-0">
      <div className="p-6">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};