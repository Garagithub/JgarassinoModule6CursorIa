import React, { useState } from 'react';
import { FormInput } from './FormInput';
import { Toggle } from './Toggle';
import { Select } from './Select';

type TabId = 'profile' | 'notifications' | 'privacy' | 'appearance';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

export const SettingsPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  
  // Profile state
  const [fullName, setFullName] = useState('Alex Martinez');
  const [email, setEmail] = useState('alex@taskflow.com');
  const [username, setUsername] = useState('alexmartinez');
  const [bio, setBio] = useState('Product designer & developer');
  const [phoneNumber, setPhoneNumber] = useState('+1 (555) 123-4567');
  
  // Notifications state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [taskUpdates, setTaskUpdates] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [teamInvites, setTeamInvites] = useState(true);
  
  // Privacy state
  const [profileVisibility, setProfileVisibility] = useState('public');
  const [showEmail, setShowEmail] = useState(false);
  const [allowMessages, setAllowMessages] = useState(true);
  const [dataCollection, setDataCollection] = useState(true);
  
  // Appearance state
  const [theme, setTheme] = useState('system');
  const [language, setLanguage] = useState('en');
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY');
  const [compactMode, setCompactMode] = useState(false);

  const tabs: Tab[] = [
    {
      id: 'profile',
      label: 'Profile',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
    },
    {
      id: 'privacy',
      label: 'Privacy',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
    {
      id: 'appearance',
      label: 'Appearance',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
  ];

  const handleSave = () => {
    // Simulate save action
    alert('Settings saved successfully!');
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Settings Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          {/* Tabs Navigation */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex overflow-x-auto" aria-label="Settings tabs">
              <div role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`${tab.id}-panel`}
                  id={`${tab.id}-tab`}
                  className={`
                    flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
                    focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500
                    ${
                      activeTab === tab.id
                        ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600'
                    }
                  `}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
              </div>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6 md:p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div
                role="tabpanel"
                id="profile-panel"
                aria-labelledby="profile-tab"
                tabIndex={0}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Profile Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormInput
                      label="Full Name"
                      value={fullName}
                      onChange={setFullName}
                      required
                      placeholder="Enter your full name"
                    />
                    <FormInput
                      label="Username"
                      value={username}
                      onChange={setUsername}
                      required
                      placeholder="Choose a username"
                      helperText="This will be your unique identifier"
                    />
                    <FormInput
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      required
                      placeholder="your@email.com"
                    />
                    <FormInput
                      label="Phone Number"
                      type="tel"
                      value={phoneNumber}
                      onChange={setPhoneNumber}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Bio
                    </label>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div
                role="tabpanel"
                id="notifications-panel"
                aria-labelledby="notifications-tab"
                tabIndex={0}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Notification Preferences
                  </h2>
                  <div className="space-y-4">
                    <Toggle
                      enabled={emailNotifications}
                      onChange={setEmailNotifications}
                      label="Email Notifications"
                      description="Receive notifications via email"
                    />
                    <Toggle
                      enabled={pushNotifications}
                      onChange={setPushNotifications}
                      label="Push Notifications"
                      description="Receive push notifications in your browser"
                    />
                    <Toggle
                      enabled={taskUpdates}
                      onChange={setTaskUpdates}
                      label="Task Updates"
                      description="Get notified when tasks are updated or completed"
                    />
                    <Toggle
                      enabled={weeklyDigest}
                      onChange={setWeeklyDigest}
                      label="Weekly Digest"
                      description="Receive a weekly summary of your activities"
                    />
                    <Toggle
                      enabled={teamInvites}
                      onChange={setTeamInvites}
                      label="Team Invites"
                      description="Get notified when you're invited to join a team"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div
                role="tabpanel"
                id="privacy-panel"
                aria-labelledby="privacy-tab"
                tabIndex={0}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Privacy Settings
                  </h2>
                  <div className="space-y-6">
                    <Select
                      label="Profile Visibility"
                      value={profileVisibility}
                      onChange={setProfileVisibility}
                      options={[
                        { value: 'public', label: 'Public - Anyone can see your profile' },
                        { value: 'private', label: 'Private - Only you can see your profile' },
                        { value: 'team', label: 'Team Only - Only team members can see' },
                      ]}
                      helperText="Control who can view your profile information"
                    />
                    <Toggle
                      enabled={showEmail}
                      onChange={setShowEmail}
                      label="Show Email"
                      description="Display your email address on your public profile"
                    />
                    <Toggle
                      enabled={allowMessages}
                      onChange={setAllowMessages}
                      label="Allow Direct Messages"
                      description="Let other users send you direct messages"
                    />
                    <Toggle
                      enabled={dataCollection}
                      onChange={setDataCollection}
                      label="Analytics & Data Collection"
                      description="Help us improve by sharing anonymous usage data"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div
                role="tabpanel"
                id="appearance-panel"
                aria-labelledby="appearance-tab"
                tabIndex={0}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Appearance Settings
                  </h2>
                  <div className="space-y-6">
                    <Select
                      label="Theme"
                      value={theme}
                      onChange={setTheme}
                      options={[
                        { value: 'light', label: 'Light' },
                        { value: 'dark', label: 'Dark' },
                        { value: 'system', label: 'System Default' },
                      ]}
                      helperText="Choose your preferred color theme"
                    />
                    <Select
                      label="Language"
                      value={language}
                      onChange={setLanguage}
                      options={[
                        { value: 'en', label: 'English' },
                        { value: 'es', label: 'Español' },
                        { value: 'fr', label: 'Français' },
                        { value: 'de', label: 'Deutsch' },
                        { value: 'ja', label: '日本語' },
                      ]}
                      helperText="Select your preferred language"
                    />
                    <Select
                      label="Date Format"
                      value={dateFormat}
                      onChange={setDateFormat}
                      options={[
                        { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                        { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                        { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
                      ]}
                      helperText="Choose how dates are displayed"
                    />
                    <Toggle
                      enabled={compactMode}
                      onChange={setCompactMode}
                      label="Compact Mode"
                      description="Reduce spacing for a more condensed interface"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-end space-x-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                type="button"
                className="px-6 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
