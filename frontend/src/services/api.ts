import axios from 'axios';
import type { AuthResponse, TasksResponse, UsersResponse, CreateTaskData, UpdateTaskData } from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: { name: string; email: string; password: string; role?: string }) =>
    api.post<AuthResponse>('/auth/register', data),
  
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data),
  
  getMe: () =>
    api.get<AuthResponse>('/auth/me')
};

export const taskAPI = {
  getAll: (params?: { status?: string; priority?: string; assignedTo?: string }) =>
    api.get<TasksResponse>('/tasks', { params }),
  
  getById: (id: number) =>
    api.get(`/tasks/${id}`),
  
  create: (data: CreateTaskData) =>
    api.post('/tasks', data),
  
  update: (id: number, data: UpdateTaskData) =>
    api.patch(`/tasks/${id}`, data),
  
  delete: (id: number) =>
    api.delete(`/tasks/${id}`)
};

export const userAPI = {
  getAll: () =>
    api.get<UsersResponse>('/users')
};

export default api;