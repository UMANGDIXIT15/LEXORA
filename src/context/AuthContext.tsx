import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserPreferences } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  preferences: UserPreferences | null;
  isLoading: boolean;
  login: (email: string) => Promise<void>;
  register: (data: { name: string; email: string; preferredLevel?: string; preferredPurpose?: string; preferredSubjects?: string[] }) => Promise<void>;
  logout: () => void;
  updatePreferences: (updates: Partial<UserPreferences>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check localStorage session or default to Alex Rivera demo user
    const savedUser = localStorage.getItem('lexora_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
      } catch (e) {
        console.error('Failed to parse cached user');
      }
    }
    // Fetch user and preferences from server
    api.getUserPreferences('usr-demo-01')
      .then(res => {
        setPreferences(res.preferences);
      })
      .catch(console.warn)
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (email: string) => {
    setIsLoading(true);
    try {
      const res = await api.login(email);
      setUser(res.user);
      localStorage.setItem('lexora_user', JSON.stringify(res.user));
      const prefRes = await api.getUserPreferences(res.user.id);
      setPreferences(prefRes.preferences);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: { name: string; email: string; preferredLevel?: string; preferredPurpose?: string; preferredSubjects?: string[] }) => {
    setIsLoading(true);
    try {
      const res = await api.register(data);
      setUser(res.user);
      localStorage.setItem('lexora_user', JSON.stringify(res.user));
      const prefRes = await api.getUserPreferences(res.user.id);
      setPreferences(prefRes.preferences);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lexora_user');
  };

  const updatePreferences = async (updates: Partial<UserPreferences>) => {
    if (!user) return;
    const res = await api.updateUserPreferences(user.id, updates);
    setPreferences(res.preferences);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        preferences,
        isLoading,
        login,
        register,
        logout,
        updatePreferences
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
