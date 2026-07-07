import { api } from './api';

export const resumeService = {
  upload: async (formData: FormData) => {
    const { data } = await api.post('/api/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return data.data;
  },
  list: async () => {
    const { data } = await api.get('/api/resume');
    return data.data;
  },
  delete: async (resumeId: string) => {
    const { data } = await api.delete('/api/resume', { data: { resumeId } });
    return data.data;
  }
};
