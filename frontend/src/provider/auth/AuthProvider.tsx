"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { api } from '@/lib/api/customApi';
import useError from '@/hooks/useError';

export interface User {
  id: string;
  fullName: string;
  email: string;
  iat:number,
  exp:number
}

interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  checkAuthStatus: () => Promise<void>; 
  isAuthenticated: boolean;
  isLoading: boolean; 
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); 
    const { errorFunc } = useError();

  const checkAuthStatus = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.get<{ user: User }>('/auth/me');
      setUser(response.data.user);
    } catch (error) {
      errorFunc(error)
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = async () => {
    setUser(null);
    try {
      await api.post('/auth/logout');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    } catch (error) {
      console.error("Logout sorğusu zamanı xəta:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, checkAuthStatus, isAuthenticated: !!user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};