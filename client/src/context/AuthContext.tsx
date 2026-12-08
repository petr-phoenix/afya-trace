import React, { createContext, useContext, useState } from 'react';
import { api } from '../lib/api';
import type { AuthUser } from '../types';
import type { LoginFormValues, RegisterFormValues } from '../lib/validation';

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  login: (values: LoginFormValues) => Promise<void>;
  register: (values: RegisterFormValues) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('afya_trace_token'),
  );
  const [user, setUser] = useState<AuthUser | null>(() => {
    const raw = localStorage.getItem('afya_trace_user');
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  });

  const persistSession = (nextToken: string, nextUser: AuthUser) => {
    localStorage.setItem('afya_trace_token', nextToken);
    localStorage.setItem('afya_trace_user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  };

  const login = async (values: LoginFormValues) => {
    const { data } = await api.post<{ user: AuthUser; accessToken: string }>(
      '/auth/login',
      values,
    );
    persistSession(data.accessToken, data.user);
  };

  const register = async (values: RegisterFormValues) => {
    const { data } = await api.post<{ user: AuthUser; accessToken: string }>(
      '/auth/register',
      values,
    );
    persistSession(data.accessToken, data.user);
  };

  const logout = () => {
    localStorage.removeItem('afya_trace_token');
    localStorage.removeItem('afya_trace_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
