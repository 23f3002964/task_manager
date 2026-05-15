import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Manage Your Tasks{' '}
          <span className="text-primary-600 dark:text-primary-400">Efficiently</span>
        </h1>

        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          A modern, full-featured task management application with authentication,
          priority levels, search, filtering, and dark mode support.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link to="/register">
            <Button size="lg" className="w-full sm:w-auto">
              Get Started Free
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-16">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-primary-600 dark:text-primary-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Secure Authentication
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              JWT-based login with hashed passwords. Your data is protected and
              sessions are managed securely.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-primary-600 dark:text-primary-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Priority Levels
            </h3>
            <p className="text-gray-600 dark:text-gray-300 dark:text-gray-400">
              Assign low, medium, or high priorities to your tasks. Focus on what matters most.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-primary-600 dark:text-primary-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Search & Filter
            </h3>
            <p className="text-gray-600 dark:text-gray-300 dark:text-gray-400">
              Find tasks instantly with full-text search and filter by priority or completion status.
            </p>
          </div>
        </div>

        {/* Extra features */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4">
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">100%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">TypeScript</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">Dark</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Mode Ready</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">SQLite</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Database</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">REST</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">API</p>
          </div>
        </div>
      </div>
    </div>
  );
};
