import React, { useState } from 'react';
import { TaskDashboard } from './TaskDashboard';
import { TeamDashboard } from './TeamDashboard';
import { SettingsPanel } from '../components/settings/SettingsPanel';
import { ProfileDemo } from './ProfileDemo';
import { ProductDemo } from './ProductDemo';
import { NavbarDemo } from './NavbarDemo';
import { useDarkMode } from '../hooks/useDarkMode';

type Page = 'dashboard' | 'team' | 'settings' | 'profiles' | 'products' | 'navbar';

export const MainApp: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('team');
  const { isDark, toggle } = useDarkMode();

  // Navigation overlay
  const [showNav, setShowNav] = useState(false);

  const pages = [
    { id: 'team' as Page, name: 'Team Collaboration', icon: '👥' },
    { id: 'dashboard' as Page, name: 'Task Dashboard', icon: '🏠' },
    { id: 'settings' as Page, name: 'Settings', icon: '⚙️' },
    { id: 'profiles' as Page, name: 'User Profiles', icon: '👤' },
    { id: 'products' as Page, name: 'Product Cards', icon: '🛍️' },
    { id: 'navbar' as Page, name: 'Navbar Demo', icon: '📱' },
  ];

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Dark Mode Toggle Button */}
      <button
        onClick={toggle}
        className="fixed top-6 right-6 z-50 w-12 h-12 bg-white dark:bg-gray-800 text-gray-800 dark:text-yellow-400 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 border border-gray-200 dark:border-gray-700"
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <span className="text-2xl">
          {isDark ? '☀️' : '🌙'}
        </span>
      </button>

      {/* Floating Navigation Button */}
      <button
        onClick={() => setShowNav(!showNav)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        aria-label="Toggle navigation menu"
      >
        <svg
          className={`w-6 h-6 transition-transform ${showNav ? 'rotate-45' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {showNav ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Navigation Overlay */}
      {showNav && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
            onClick={() => setShowNav(false)}
          />
          <div className="fixed bottom-24 right-6 z-50 bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 min-w-[280px] animate-fade-in-down">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span className="mr-2">🎨</span>
              Component Demos
            </h3>
            <nav className="space-y-2">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => {
                    setCurrentPage(page.id);
                    setShowNav(false);
                  }}
                  className={`
                    w-full text-left px-4 py-3 rounded-lg transition-all font-medium
                    flex items-center space-x-3
                    ${
                      currentPage === page.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                  `}
                >
                  <span className="text-xl">{page.icon}</span>
                  <span>{page.name}</span>
                  {currentPage === page.id && (
                    <svg className="w-5 h-5 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Click outside to close or press ESC
              </p>
            </div>
          </div>
        </>
      )}

      {/* Page Content */}
      <div>
        {currentPage === 'team' && <TeamDashboard />}
        {currentPage === 'dashboard' && <TaskDashboard />}
        {currentPage === 'settings' && <SettingsPanel />}
        {currentPage === 'profiles' && <ProfileDemo />}
        {currentPage === 'products' && <ProductDemo />}
        {currentPage === 'navbar' && <NavbarDemo />}
      </div>
    </div>
  );
};
