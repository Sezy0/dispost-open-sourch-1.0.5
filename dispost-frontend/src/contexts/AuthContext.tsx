"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import authService, { User, RegisterData, LoginData, ApiErrorResponse } from '@/services/auth';

interface AuthContextType {
  // State
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  register: (data: RegisterData) => Promise<{ success: boolean; errors?: any }>;
  login: (data: LoginData) => Promise<{ success: boolean; action?: string; email?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  // Initialize auth state on mount
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      if (authService.isAuthenticated()) {
        await refreshUser();
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; errors?: any }> => {
    try {
      setIsLoading(true);
      const response = await authService.register(data);
      
      if (response.success) {
        // Redirect to email verification page with email parameter
        const email = encodeURIComponent(data.email);
        router.push(`/auth/email-verification?email=${email}`);
        return { success: true };
      }
      
      return { success: false };
    } catch (error: any) {
      console.error('Registration failed:', error);
      
      // Return errors for form handling
      return {
        success: false,
        errors: error.errors || { general: [error.message || 'Registration failed. Please try again.'] }
      };
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (data: LoginData): Promise<{ success: boolean; action?: string; email?: string }> => {
    try {
      setIsLoading(true);
      const response = await authService.login(data);
      
      if (response.success) {
        setUser(response.data.user);
        setIsAuthenticated(true);
        
        // Redirect to dashboard or home
        router.push('/dashboard');
        return { success: true };
      }
      
      return { success: false };
    } catch (error: any) {
      console.error('Login failed:', error);
      
      // Check if it's an email verification error
      if (error.action === 'email_verification_required') {
        return {
          success: false,
          action: 'email_verification_required',
          email: error.data?.email
        };
      }
      
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await authService.logout();
      
      setUser(null);
      setIsAuthenticated(false);
      
      // Redirect to login page
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshUser = async (): Promise<void> => {
    try {
      const response = await authService.getProfile();
      
      if (response.success) {
        setUser(response.data.user);
        setIsAuthenticated(true);
      }
    } catch (error: any) {
      console.error('Get profile error:', error);
      
      // If token is invalid, clear auth state
      if (error.message?.includes('expired') || error.message?.includes('invalid')) {
        setUser(null);
        setIsAuthenticated(false);
        authService.logout(); // Clear token
      }
    }
  };

  const value: AuthContextType = {
    // State
    user,
    isLoading,
    isAuthenticated,

    // Actions
    register,
    login,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
}

export default AuthContext;
