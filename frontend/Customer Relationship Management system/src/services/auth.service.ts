import api from './api';
import type { ApiResponse } from '../types';

export const authService = {
  login: async (email: string, password: string): Promise<ApiResponse> => {
    try {
      console.log('📝 Sending login request to backend...');
      const response = await api.post('/login', { email, password });
      
      const { token, user } = response.data;
      console.log('📨 Backend response:', { hasToken: !!token, hasUser: !!user });

      // Store token
      if (token) {
        localStorage.setItem('token', token);
        console.log('✅ Token stored in localStorage');
      } else {
        throw new Error('No token received from backend');
      }

      // Store user (if backend sends it)
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
        console.log('✅ User stored in localStorage:', user);
      }

      return response.data;
    } catch (error: any) {
      console.error('❌ Login service error:', error.message);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('✅ Logged out - storage cleared');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
};