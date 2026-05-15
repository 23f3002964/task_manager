import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { Task, CreateTaskRequest, UpdateTaskRequest } from '../types';
import { TaskList, TaskFilters, TaskForm } from '../components/tasks';
import { Button, useToast, LoadingSpinner } from '../components/common';
import { Layout } from '../components/layout';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { showToast } = useToast();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [completedFilter, setCompletedFilter] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (priorityFilter) params.priority = priorityFilter;
      if (completedFilter) params.completed = completedFilter;

      const response = await api.getTasks(Object.keys(params).length > 0 ? params : undefined);
      setTasks(response.tasks);
    } catch (error: any) {
      showToast('Failed to fetch tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, priorityFilter, completedFilter, showToast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (data: CreateTaskRequest) => {
    try {
      setFormLoading(true);
      await api.createTask(data);
      showToast('Task created successfully', 'success');
      setShowTaskForm(false);
      fetchTasks();
    } catch (error: any) {
      showToast(error.response?.data?.error || 'Failed to create task', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateTask = async (data: UpdateTaskRequest) => {
    if (!editingTask) return;
    try {
      setFormLoading(true);
      await api.updateTask(editingTask.id, data);
      showToast('Task updated successfully', 'success');
      setEditingTask(null);
      fetchTasks();
    } catch (error: any) {
      showToast(error.response?.data?.error || 'Failed to update task', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await api.deleteTask(id);
      showToast('Task deleted successfully', 'success');
      fetchTasks();
    } catch (error: any) {
      showToast(error.response?.data?.error || 'Failed to delete task', 'error');
    }
  };

  const handleToggleComplete = async (id: number, newCompletedState: boolean) => {
    try {
      await api.updateTask(id, { completed: newCompletedState });
      showToast(`Task marked as ${newCompletedState ? 'completed' : 'incomplete'}`, 'success');
      fetchTasks();
    } catch (error: any) {
      showToast('Failed to update task status', 'error');
    }
  };

  const handleClearFilters = () => {
    setSearch('');
    setPriorityFilter('');
    setCompletedFilter('');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed === 1).length;
  const activeTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter((t) => t.priority === 'high' && t.completed === 0).length;

  return (
    <Layout onLogout={handleLogout}>
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalTasks}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{activeTasks}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
          <p className="text-2xl font-bold text-gray-500 dark:text-gray-400">{completedTasks}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">High Priority</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">{highPriorityTasks}</p>
        </div>
      </div>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
          loading={formLoading}
        />
      )}

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Tasks</h2>
        <Button onClick={() => setShowTaskForm(true)} disabled={showTaskForm}>
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          New Task
        </Button>
      </div>

      {/* Filters */}
      <TaskFilters
        search={search}
        priorityFilter={priorityFilter}
        completedFilter={completedFilter}
        onSearchChange={setSearch}
        onPriorityChange={setPriorityFilter}
        onCompletedChange={setCompletedFilter}
        onClearFilters={handleClearFilters}
      />

      {/* Task List */}
      <div className="mt-6">
        <TaskList
          tasks={tasks}
          loading={loading}
          onEdit={(task) => {
            setEditingTask(task);
            setShowTaskForm(true);
          }}
          onDelete={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
        />
      </div>
    </Layout>
  );
};
