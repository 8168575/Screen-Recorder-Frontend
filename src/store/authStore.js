import { create } from 'zustand';
import { api } from '../lib/api.js';

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: true,
  error: '',
  async checkAuth() {
    try {
      const response = await api.get('/api/auth/me');
      set({ user: response.data.user, isLoading: false, error: '' });
    } catch {
      set({ user: null, isLoading: false });
    }
  },
  async login(email, password) {
    set({ isLoading: true, error: '' });
    try {
      const response = await api.post('/api/auth/login', { email, password });
      set({ user: response.data.user, isLoading: false });
      return response.data.user;
    } catch (error) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },
  async register(payload) {
    set({ isLoading: true, error: '' });
    try {
      const response = await api.post('/api/auth/register', payload);
      set({ user: response.data.user, isLoading: false });
      return response.data.user;
    } catch (error) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },
  async logout() {
    await api.post('/api/auth/logout').catch(() => null);
    set({ user: null, error: '', isLoading: false });
  }
}));

