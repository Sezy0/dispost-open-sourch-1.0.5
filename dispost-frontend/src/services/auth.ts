import axios, { AxiosResponse } from 'axios';
import Cookies from 'js-cookie';

// Types
export interface User {
  id: number;
  user_id: string;
  username: string;
  role: string;
  max_config: number;
  expired_plan?: string;
  registration_date?: string;
  is_suspend?: boolean;
  discord_id?: string;
  discord_avatar?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
    token_type: string;
  };
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface DiscordRegisterData {
  username: string;
  discord_id: string;
  discord_avatar: string;
  email: string;
}

// API Base Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
const API_VERSION = 'v1';

// Create axios instance
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/${API_VERSION}`,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add auth token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Token management
export const setToken = (token: string): void => {
  Cookies.set('auth_token', token, {
    expires: 7, // 7 days
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  });
};

export const getToken = (): string | null => {
  return Cookies.get('auth_token') || null;
};

export const removeToken = (): void => {
  Cookies.remove('auth_token');
};

// Auth API Functions
export const authService = {
  /**
   * Register new user
   */
  register: async (data: RegisterData): Promise<AuthResponse> => {
    try {
      const response: AxiosResponse<AuthResponse> = await apiClient.post('/auth/register', data);
      
      // Don't save token on registration - user needs to login
      return response.data;
    } catch (error: any) {
      console.error('Registration error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Registration failed. Please try again.' 
      };
    }
  },

  /**
   * Register with Discord OAuth
   */
  registerDiscord: async (data: DiscordRegisterData): Promise<AuthResponse> => {
    try {
      const response: AxiosResponse<AuthResponse> = await apiClient.post('/auth/register/discord', data);
      
      // Don't save token on registration - user needs to login or auto-login after Discord OAuth
      return response.data;
    } catch (error: any) {
      console.error('Discord registration error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Discord registration failed. Please try again.' 
      };
    }
  },

  /**
   * Discord OAuth callback
   */
  discordCallback: async (code: string): Promise<AuthResponse & { action: 'login' | 'register' }> => {
    try {
      const response: AxiosResponse<AuthResponse & { action: 'login' | 'register' }> = await apiClient.post('/auth/discord/callback', {
        code
      });
      
      // Save token regardless of login or register
      if (response.data.success && response.data.data.token) {
        setToken(response.data.data.token);
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Discord callback error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Discord authentication failed. Please try again.' 
      };
    }
  },

  /**
   * Login user
   */
  login: async (data: LoginData): Promise<AuthResponse> => {
    try {
      const response: AxiosResponse<AuthResponse> = await apiClient.post('/auth/login', data);
      
      if (response.data.success && response.data.data.token) {
        setToken(response.data.data.token);
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Login error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Login failed. Please check your credentials.' 
      };
    }
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeToken();
    }
  },

  /**
   * Get current user profile
   */
  getProfile: async (): Promise<{ success: true; data: { user: User } }> => {
    try {
      const response = await apiClient.get('/auth/me');
      return response.data;
    } catch (error: any) {
      console.error('Get profile error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Failed to get user profile.' 
      };
    }
  },

  /**
   * Refresh auth token
   */
  refreshToken: async (): Promise<AuthResponse> => {
    try {
      const response: AxiosResponse<AuthResponse> = await apiClient.post('/auth/refresh');
      
      if (response.data.success && response.data.data.token) {
        setToken(response.data.data.token);
      }
      
      return response.data;
    } catch (error: any) {
      console.error('Token refresh error:', error);
      removeToken(); // Remove invalid token
      throw error.response?.data || { 
        success: false, 
        message: 'Session expired. Please login again.' 
      };
    }
  },

  /**
   * Send password reset email
   */
  forgotPassword: async (email: string): Promise<{ success: true; message: string }> => {
    try {
      const response = await apiClient.post('/auth/password/forgot', { email });
      return response.data;
    } catch (error: any) {
      console.error('Forgot password error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Failed to send password reset email. Please try again.' 
      };
    }
  },

  /**
   * Reset password with token
   */
  resetPassword: async (data: { token: string; email: string; password: string; password_confirmation: string }): Promise<{ success: true; message: string }> => {
    try {
      const response = await apiClient.post('/auth/password/reset', data);
      return response.data;
    } catch (error: any) {
      console.error('Reset password error:', error);
      throw error.response?.data || { 
        success: false, 
        message: 'Failed to reset password. Please try again.' 
      };
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: (): boolean => {
    return !!getToken();
  },
};

export default authService;
