import axios, { AxiosInstance, AxiosError } from 'axios';
import type { AuthResponse, LoginRequest, RegisterRequest, TasksResponse, Task, CreateTaskRequest, UpdateTaskRequest } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor to handle 401 and token expiry
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', data);
    return response.data;
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  async getCurrentUser(): Promise<{ user: { id: number; username: string } }> {
    const response = await this.client.get('/auth/me');
    return response.data;
  }

  // Task endpoints
  async getTasks(params?: {
    search?: string;
    priority?: string;
    completed?: string;
    sortBy?: string;
  }): Promise<TasksResponse> {
    const response = await this.client.get<TasksResponse>('/tasks', { params });
    return response.data;
  }

  async getTask(id: number): Promise<{ task: Task }> {
    const response = await this.client.get<{ task: Task }>(`/tasks/${id}`);
    return response.data;
  }

  async createTask(data: CreateTaskRequest): Promise<{ task: Task; message: string }> {
    const response = await this.client.post<{ task: Task; message: string }>('/tasks', data);
    return response.data;
  }

  async updateTask(id: number, data: UpdateTaskRequest): Promise<{ task: Task; message: string }> {
    const response = await this.client.put<{ task: Task; message: string }>(`/tasks/${id}`, data);
    return response.data;
  }

  async deleteTask(id: number): Promise<{ message: string }> {
    const response = await this.client.delete<{ message: string }>(`/tasks/${id}`);
    return response.data;
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const response = await this.client.get('/health');
    return response.data;
  }
}

export const api = new ApiService();
export default api;
