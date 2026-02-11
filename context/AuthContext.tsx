
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { authApi, userApi } from '../utils/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; budget?: number; interests?: string[]; travelStyle?: string[] }) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  getUserById: (id: string) => User | undefined;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('tb_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login({ email, password });
      
      if (response.error) {
        throw new Error(response.error);
      }
      
      if (response.data) {
        const { user, token } = response.data;
        setUser(user);
        localStorage.setItem('tb_user', JSON.stringify(user));
        localStorage.setItem('tb_token', token);
        return;
      }
      
      throw new Error('Invalid credentials');
    } catch (error) {
      throw error;
    }
  };

  const register = async (data: { name: string; email: string; password: string }) => {
    try {
      const response = await authApi.register(data);
      
      if (response.error) {
        throw new Error(response.error);
      }
      
      if (response.data) {
        const { user, token } = response.data;
        setUser(user);
        localStorage.setItem('tb_user', JSON.stringify(user));
        localStorage.setItem('tb_token', token);
        return;
      }
      
      throw new Error('Registration failed');
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tb_user');
    localStorage.removeItem('tb_token');
  };

  const updateProfile = async (data: Partial<User>) => {
    try {
      if (user) {
        const response = await userApi.updateUserProfile(data);
        
        if (response.error) {
          throw new Error(response.error);
        }
        
        if (response.data) {
          const updated = { ...user, ...response.data };
          setUser(updated);
          localStorage.setItem('tb_user', JSON.stringify(updated));
        }
      }
    } catch (error) {
      throw error;
    }
  };

  const getUserById = (id: string) => {
    // Check if it's the current user
    if (user?.id === id) return user;
    
    // For now, return undefined for other users
    // In a real app, you'd fetch from backend or maintain a cache
    return undefined;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfile, getUserById }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
