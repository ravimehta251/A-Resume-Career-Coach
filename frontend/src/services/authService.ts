import { api } from './api';

export const authService = {
  register: async (payload: { name: string; email: string; password: string; role?: 'Student' | 'Admin' }) => {
    const { data } = await api.post('/api/auth/register', payload);
    return data.data;
  },
  login: async (payload: { email: string; password: string }) => {
    const { data } = await api.post('/api/auth/login', payload);
    return data.data;
  },
  logout: async () => {
    const { data } = await api.post('/api/auth/logout');
    return data.data;
  },
  forgotPassword: async (payload: { email: string }) => {
    const { data } = await api.post('/api/auth/forgot-password', payload);
    return data.data;
  },
  resetPassword: async (token: string, payload: { password: string }) => {
    const { data } = await api.post(`/api/auth/reset-password/${token}`, payload);
    return data.data;
  },
  profile: async () => {
    const { data } = await api.get('/api/user/profile');
    return data.data;
  },
  updateProfile: async (payload: Record<string, unknown>) => {
    const { data } = await api.put('/api/user/profile', payload);
    return data.data;
  }
};
