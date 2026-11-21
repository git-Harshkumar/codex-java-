import { axiosInstance } from './axiosInstance';
import { User, Note, Progress, UserStats, Quiz, DiagramData } from '../../types/models';

/* ─── Authentication Services ─────────────────────────────────────── */
export const authService = {
  register: async (name: string, email: string, password: string): Promise<User> => {
    const res = await axiosInstance.post<User>('/api/auth/register', { name, email, password });
    return res.data;
  },

  login: async (email: string, password: string): Promise<User> => {
    const res = await axiosInstance.post<User>('/api/auth/login', { email, password });
    return res.data;
  },

  googleAuth: async (payload: { email: string; name?: string; photoUrl?: string }): Promise<User> => {
    const res = await axiosInstance.post<User>('/api/auth/google', payload);
    return res.data;
  },
};

/* ─── AI Services ─────────────────────────────────────────────────── */
export const aiService = {
  ask: async (question: string): Promise<string> => {
    const res = await axiosInstance.post('/api/ai/ask', { question }, { responseType: 'text' });
    return res.data;
  },

  rawPrompt: async (prompt: string): Promise<string> => {
    const res = await axiosInstance.post('/api/ai/raw', { prompt }, { responseType: 'text' });
    return res.data;
  },

  explainTopic: async (topic: string, level: string): Promise<string> => {
    const res = await axiosInstance.get('/api/ai/explain', {
      params: { topic, level },
      responseType: 'text',
    });
    return res.data;
  },

  explainCode: async (code: string, language: string): Promise<string> => {
    const res = await axiosInstance.post('/api/ai/explain-code', code, {
      params: { language },
      headers: { 'Content-Type': 'text/plain' },
      responseType: 'text',
    });
    return res.data;
  },

  generateQuiz: async (topic: string, difficulty: string, count = 5): Promise<Quiz> => {
    const res = await axiosInstance.get<Quiz>('/api/ai/quiz', {
      params: { topic, difficulty, count },
    });
    return res.data;
  },

  generateDiagram: async (topic: string): Promise<DiagramData> => {
    const res = await axiosInstance.get<DiagramData>('/api/ai/diagram', {
      params: { topic },
    });
    return res.data;
  },

  saveApiKey: async (key: string): Promise<string> => {
    const res = await axiosInstance.post('/api/ai/key', { key }, { responseType: 'text' });
    return res.data;
  },
};

/* ─── Notes Services ──────────────────────────────────────────────── */
export const noteService = {
  getNotes: async (userId: number = 1): Promise<Note[]> => {
    try {
      const res = await axiosInstance.get<Note[]>('/api/notes', { params: { userId } });
      return Array.isArray(res.data) ? res.data : [];
    } catch {
      return [];
    }
  },

  searchNotes: async (keyword: string, userId: number = 1): Promise<Note[]> => {
    try {
      const res = await axiosInstance.get<Note[]>('/api/notes/search', {
        params: { userId, keyword },
      });
      return Array.isArray(res.data) ? res.data : [];
    } catch {
      return [];
    }
  },

  createNote: async (note: Partial<Note>): Promise<Note> => {
    const res = await axiosInstance.post<Note>('/api/notes', note);
    return res.data;
  },

  updateNote: async (id: number, note: Partial<Note>): Promise<Note> => {
    const res = await axiosInstance.put<Note>(`/api/notes/${id}`, note);
    return res.data;
  },

  deleteNote: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/api/notes/${id}`);
  },
};

/* ─── Progress & Stats Services ──────────────────────────────────── */
export const progressService = {
  getProgress: async (userId: number = 1): Promise<Progress[]> => {
    try {
      const res = await axiosInstance.get<Progress[]>('/api/progress', { params: { userId } });
      return Array.isArray(res.data) ? res.data : [];
    } catch {
      return [];
    }
  },

  getStats: async (userId: number = 1): Promise<UserStats> => {
    try {
      const res = await axiosInstance.get<UserStats>('/api/progress/stats', { params: { userId } });
      return res.data || { totalTopics: 0, totalQuestions: 0, avgScore: 0, streak: 0 };
    } catch {
      return { totalTopics: 0, totalQuestions: 0, avgScore: 0, streak: 0 };
    }
  },

  recordProgress: async (data: {
    userId: number;
    topicName: string;
    correctAnswers: number;
    totalQuestions: number;
  }): Promise<Progress> => {
    const res = await axiosInstance.post<Progress>('/api/progress/record', data);
    return res.data;
  },
};

