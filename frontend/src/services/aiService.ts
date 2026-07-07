import { api } from './api';

export const aiService = {
  analyze: async (payload: { resumeText?: string; resumeId?: string; targetRole?: string }) => {
    const { data } = await api.post('/api/ai/analyze', payload);
    return data.data;
  },
  chat: async (messages: Array<{ role: string; content: string }>) => {
    const { data } = await api.post('/api/ai/chat', { messages });
    return data.data;
  },
  interview: async (payload: Record<string, unknown>) => {
    const { data } = await api.post('/api/ai/interview', payload);
    return data.data;
  },
  roadmap: async (payload: { targetRole: string; missingSkills: string[] }) => {
    const { data } = await api.post('/api/ai/roadmap', payload);
    return data.data;
  },
  rewrite: async (payload: { section: string; level: 'Fresher' | 'Internship' | 'Experienced' }) => {
    const { data } = await api.post('/api/ai/rewrite', payload);
    return data.data;
  },
  coverLetter: async (payload: { resumeSummary: string; jobDescription: string; companyName: string }) => {
    const { data } = await api.post('/api/ai/cover-letter', payload);
    return data.data;
  },
  interviews: async () => {
    const { data } = await api.get('/api/ai/interviews');
    return data.data;
  },
  roadmaps: async () => {
    const { data } = await api.get('/api/ai/roadmaps');
    return data.data;
  }
};
