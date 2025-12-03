import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@shared/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role: 'job-seeker' | 'job-creator') => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  clearAuth: () => void;
}

// Demo users
const DEMO_USERS = {
  'jobseeker@example.com': {
    id: '1',
    email: 'jobseeker@example.com',
    name: 'John Doe',
    role: 'job-seeker' as const,
  },
  'recruiter@example.com': {
    id: '2',
    email: 'recruiter@example.com',
    name: 'Jane Smith',
    role: 'job-creator' as const,
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: async (email: string, password: string, role: 'job-seeker' | 'job-creator') => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const demoUser = DEMO_USERS[email as keyof typeof DEMO_USERS];
        
        if (!demoUser) {
          throw new Error('Invalid credentials');
        }
        
        if (demoUser.role !== role) {
          throw new Error(`Please use ${demoUser.role === 'job-seeker' ? 'Job Seeker' : 'Job Creator'} mode for this account`);
        }
        
        if (password !== 'demo123') {
          throw new Error('Invalid credentials');
        }
        
        set({ 
          user: demoUser, 
          isAuthenticated: true, 
          isLoading: false 
        });
      },
      
      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false 
        });
      },
      
      setUser: (user: User) => {
        set({ user });
      },
      
      clearAuth: () => {
        set({ 
          user: null, 
          isAuthenticated: false 
        });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);