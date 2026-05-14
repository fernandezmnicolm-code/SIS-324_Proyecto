import axios from 'axios';

const api = axios.create({
  baseURL: '', // Uses proxy in development
  withCredentials: true, // Important for session cookies
});

export const authService = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  register: (userData) => api.post('/api/auth/register', userData),
  logout: () => api.post('/api/auth/logout'),
};

export const userService = {
  getAll: () => api.get('/api/users'),
  getById: (id) => api.get(`/api/users/${id}`),
  create: (user) => api.post('/api/users', user),
  update: (id, user) => api.put(`/api/users/${id}`, user),
  delete: (id) => api.delete(`/api/users/${id}`),
  resetPassword: (id, password) => api.patch(`/api/users/${id}/reset-password`, { password }),
};

export default api;
