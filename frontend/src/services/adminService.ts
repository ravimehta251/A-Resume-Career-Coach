import { api } from './api';

export const adminService = {
  users: async () => {
    const { data } = await api.get('/api/admin/users');
    return data.data;
  },
  analytics: async () => {
    const { data } = await api.get('/api/admin/analytics');
    return data.data;
  },
  deleteUser: async (userId: string) => {
    const { data } = await api.delete(`/api/admin/users/${userId}`);
    return data.data;
  }
};
