import React from 'react';
import type { Priority } from '../../types';

interface TaskFiltersProps {
  search: string;
  priorityFilter: string;
  completedFilter: string;
  onSearchChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
  onCompletedChange: (value: string) => void;
  onClearFilters: () => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  search,
  priorityFilter,
  completedFilter,
  onSearchChange,
  onPriorityChange,
  onCompletedFilterChange,
  onClearFilters,
}) => {
  const hasActiveFilters = search || priorityFilter || completedFilter;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex flex-wrap gap-4">
        {/* Search */}
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Priority Filter */}
        <div className="min-w-[150px]">
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {/* Completed Filter */}
        <div className="min-w-[150px]">
          <select
            value={completedFilter}
            onChange={(e) => onCompletedFilterChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All Status</option>
            <option value="false">Active</option>
            <option value="true">Completed</option>
          </select>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white border border-transparent hover:border-gray-300 dark:hover:border-gray-600 rounded-lg transition-colors"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Active filter indicators */}
      {hasActiveFilters && (
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gray-500 dark:text-gray-400">Active filters:</span>
          {search && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-300">
              Search: "{search}"
              <button
                onClick={() => onSearchChange('')}
                className="ml-1 hover:text-primary-600"
              >
                ×
              </button>
            </span>
          )}
          {priorityFilter && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-300">
              Priority: {priorityFilter}
              <button
                onClick={() => onPriorityChange('')}
                className="ml-1 hover:text-primary-600"
              >
                ×
              </button>
            </span>
          )}
          {completedFilter && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-300">
              {completedFilter === 'true' ? 'Completed' : 'Active'}
              <button
                onClick={() => onCompletedFilterChange('')}
                className="ml-1 hover:text-primary-600"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
