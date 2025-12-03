import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useAuthStore } from '@/auth/stores/authStore';

interface NotificationSettings {
  email: boolean;
  push: boolean;
  weeklyReports: boolean;
  applicationUpdates: boolean;
  newMessages: boolean;
}

interface SettingsState {
  theme: 'light' | 'dark';
  notifications: NotificationSettings;
  unreadNotifications: number;
  profile: {
    name: string;
    email: string;
    jobTitle: string;
    location: string;
    phone: string;
    avatarColor: string;
  };
  
  // Actions
  setTheme: (theme: 'light' | 'dark') => void;
  updateNotifications: (settings: Partial<NotificationSettings>) => void;
  updateProfile: (profile: Partial<SettingsState['profile']>) => void;
  incrementUnreadNotifications: () => void;
  clearUnreadNotifications: () => void;
  addUnreadNotification: (count?: number) => void;
  markNotificationsAsRead: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      unreadNotifications: 3, // Mock initial unread notifications
      notifications: {
        email: true,
        push: true,
        weeklyReports: true,
        applicationUpdates: true,
        newMessages: true,
      },
      profile: {
        name: '',
        email: '',
        jobTitle: '',
        location: '',
        phone: '',
        avatarColor: 'from-blue-500 to-purple-500',
      },
      
      setTheme: (theme) => {
        set({ theme });
        // Apply theme to document
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      updateNotifications: (settings) => {
        set((state) => ({
          notifications: { ...state.notifications, ...settings },
        }));
      },
      
      updateProfile: (profile) => {
        set((state) => ({
          profile: { ...state.profile, ...profile },
        }));
      },
      
      incrementUnreadNotifications: () => {
        set((state) => ({
          unreadNotifications: state.unreadNotifications + 1,
        }));
      },
      
      clearUnreadNotifications: () => {
        set({ unreadNotifications: 0 });
      },
      
      addUnreadNotification: (count = 1) => {
        set((state) => ({
          unreadNotifications: state.unreadNotifications + count,
        }));
      },
      
      markNotificationsAsRead: () => {
        set({ unreadNotifications: 0 });
      },
    }),
    {
      name: 'settings-storage',
    }
  )
);