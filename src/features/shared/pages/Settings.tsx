import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Moon, 
  Sun, 
  Database, 
  LogOut,
  Save,
  Mail,
  Smartphone,
  Shield,
  Palette,
  Eye,
  EyeOff
} from 'lucide-react';
import { Card } from '@shared/components/Card';
import { Button } from '@shared/components/Button';
import { useAuthStore } from '@auth/stores/authStore';
import { useSettingsStore } from '@features/shared/stores/settingsStore';
import toast from 'react-hot-toast';

export const Settings: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { 
    theme, 
    notifications, 
    profile, 
    setTheme, 
    updateNotifications, 
    updateProfile,
    clearUnreadNotifications 
  } = useSettingsStore();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [localProfile, setLocalProfile] = useState(profile);
  const [localNotifications, setLocalNotifications] = useState(notifications);
  const [showThemePreview, setShowThemePreview] = useState(false);

  useEffect(() => {
    setLocalProfile(profile);
    setLocalNotifications(notifications);
  }, [profile, notifications]);

  useEffect(() => {
    if (user && !profile.name) {
      updateProfile({
        name: user.name,
        email: user.email,
        jobTitle: user.role === 'job-seeker' ? 'Software Engineer' : 'Recruitment Manager',
      });
    }
  }, [user, profile.name, updateProfile]);

  const handleProfileChange = (field: string, value: string) => {
    setLocalProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setLocalNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveProfile = () => {
    updateProfile(localProfile);
    toast.success('Profile updated successfully!');
  };

  const handleSaveNotifications = () => {
    updateNotifications(localNotifications);
    toast.success('Notification preferences saved!');
  };

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    toast.success(`Theme changed to ${newTheme} mode`);
  };

  const handleExportData = () => {
    toast('Exporting your data...');
    // In real app, this would trigger data export
  };

  const handleClearNotifications = () => {
    clearUnreadNotifications();
    toast.success('All notifications marked as read!');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      toast.error('Account deletion would be processed here');
    }
  };

  const avatarColors = [
    'from-blue-500 to-purple-500',
    'from-green-500 to-teal-500',
    'from-orange-500 to-red-500',
    'from-purple-500 to-pink-500',
    'from-teal-500 to-blue-500',
    'from-yellow-500 to-orange-500',
  ];

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'data', label: 'Data', icon: Database },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your account preferences and settings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Navigation */}
        <div className="lg:col-span-1">
          <Card>
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 font-medium'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </Card>
        </div>

        {/* Right Column - Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <Card>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Profile Settings
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">Update your personal information</p>
                </div>
                <div className={`w-16 h-16 bg-gradient-to-br ${localProfile.avatarColor} rounded-full flex items-center justify-center text-white font-bold text-2xl`}>
                  {localProfile.name?.charAt(0) || user?.name?.charAt(0) || 'U'}
                </div>
              </div>

              <div className="space-y-6">
                {/* Avatar Color Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Avatar Color
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {avatarColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => handleProfileChange('avatarColor', color)}
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} ${
                          localProfile.avatarColor === color ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                        }`}
                        title={color.split(' ').join(' → ')}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={localProfile.name}
                      onChange={(e) => handleProfileChange('name', e.target.value)}
                      className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={localProfile.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                      className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Job Title
                    </label>
                    <input
                      type="text"
                      value={localProfile.jobTitle}
                      onChange={(e) => handleProfileChange('jobTitle', e.target.value)}
                      className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                      placeholder={user?.role === 'job-seeker' ? 'Software Engineer' : 'Recruitment Manager'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={localProfile.location}
                      onChange={(e) => handleProfileChange('location', e.target.value)}
                      className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                      placeholder="San Francisco, CA"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={localProfile.phone}
                    onChange={(e) => handleProfileChange('phone', e.target.value)}
                    className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button onClick={handleSaveProfile}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <Card>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Notification Preferences
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">Control how and when you receive notifications</p>
                </div>
                <Button variant="outline" size="sm" onClick={handleClearNotifications}>
                  Mark all as read
                </Button>
              </div>

              <div className="space-y-4">
                {Object.entries(localNotifications).map(([key, value]) => {
                  const labelMap: Record<string, string> = {
                    email: 'Email Notifications',
                    push: 'Push Notifications',
                    weeklyReports: 'Weekly Reports',
                    applicationUpdates: 'Application Updates',
                    newMessages: 'New Messages',
                  };
                  
                  const descriptionMap: Record<string, string> = {
                    email: 'Receive updates via email',
                    push: 'Browser notifications',
                    weeklyReports: 'Weekly summary emails',
                    applicationUpdates: 'Status changes on applications',
                    newMessages: 'Notifications for new messages',
                  };

                  return (
                    <div key={key} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{labelMap[key]}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{descriptionMap[key]}</div>
                      </div>
                      <button
                        onClick={() => handleNotificationToggle(key as keyof typeof notifications)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          value ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full transform transition-transform ${
                            value ? 'translate-x-7' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}

                <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button onClick={handleSaveNotifications}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Preferences
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                <Palette className="w-5 h-5 mr-2" />
                Appearance
              </h2>

              <div className="space-y-6">
                {/* Theme Toggle */}
                <div className="flex items-center justify-between p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">Theme</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Switch between light and dark mode
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setShowThemePreview(!showThemePreview)}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700"
                    >
                      {showThemePreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={handleThemeToggle}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        theme === 'dark' ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    >
                      <span className="sr-only">Toggle theme</span>
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {theme === 'dark' ? 'Dark' : 'Light'}
                    </span>
                  </div>
                </div>

                {/* Theme Preview */}
                {showThemePreview && (
                  <div className={`p-6 border rounded-lg ${
                    theme === 'dark' 
                      ? 'border-gray-700 bg-gray-900 text-white' 
                      : 'border-gray-200 bg-white text-gray-900'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-medium">Theme Preview</div>
                        <div className="text-sm opacity-75">This is how your theme looks</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {theme === 'dark' ? (
                          <Moon className="w-5 h-5" />
                        ) : (
                          <Sun className="w-5 h-5" />
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className={`p-3 rounded ${
                        theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
                      }`}>
                        Sample card content
                      </div>
                      <div className="flex space-x-2">
                        <button className={`px-3 py-1.5 rounded text-sm ${
                          theme === 'dark' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          Primary Button
                        </button>
                        <button className={`px-3 py-1.5 rounded text-sm border ${
                          theme === 'dark' 
                            ? 'border-gray-700 text-gray-300' 
                            : 'border-gray-300 text-gray-700'
                        }`}>
                          Secondary Button
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Data Management */}
          {activeTab === 'data' && (
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                <Database className="w-5 h-5 mr-2" />
                Data Management
              </h2>

              <div className="space-y-4">
                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="font-medium text-gray-900 dark:text-white mb-2">Export Your Data</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Download all your data in JSON format for backup or transfer
                  </div>
                  <Button variant="outline" onClick={handleExportData}>
                    <Database className="w-4 h-4 mr-2" />
                    Export All Data
                  </Button>
                </div>

                <div className="p-4 border border-red-200 dark:border-red-900 rounded-lg bg-red-50 dark:bg-red-900/20">
                  <div className="font-medium text-red-900 dark:text-red-200 mb-2">Delete Account</div>
                  <div className="text-sm text-red-700 dark:text-red-300 mb-4">
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </div>
                  <Button variant="danger" onClick={handleDeleteAccount}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Security
              </h2>

              <div className="space-y-6">
                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="font-medium text-gray-900 dark:text-white mb-2">Change Password</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Update your password to keep your account secure
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Password
                      </label>
                      <input
                        type="password"
                        className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        placeholder="Enter current password"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        placeholder="Enter new password"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        className="input-field dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                        placeholder="Confirm new password"
                      />
                    </div>
                    <Button>Update Password</Button>
                  </div>
                </div>

                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="font-medium text-gray-900 dark:text-white mb-2">Two-Factor Authentication</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Add an extra layer of security to your account
                  </div>
                  <Button variant="outline">Enable 2FA</Button>
                </div>

                <div className="p-4 border border-yellow-200 dark:border-yellow-900 rounded-lg bg-yellow-50 dark:bg-yellow-900/20">
                  <div className="font-medium text-yellow-900 dark:text-yellow-200 mb-2">Active Sessions</div>
                  <div className="text-sm text-yellow-700 dark:text-yellow-300 mb-4">
                    You are currently logged in on this device
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Current Session</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">This device • Just now</div>
                    </div>
                    <Button variant="outline" size="sm">
                      Logout Other Devices
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Account Actions */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Actions</h2>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-center"
                onClick={logout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};