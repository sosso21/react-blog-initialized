'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type AuthUser = { email: string };

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'mockAuthUser';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser =
      typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string) => {
    if (!email || !password) {
      return { error: 'Email and password are required' };
    }

    // Mock success
    await Promise.resolve();
    return { error: null };
  };

  const signIn = async (email: string, password: string) => {
    if (!email || !password) {
      return { error: 'Email and password are required' };
    }

    const mockUser = { email };
    setUser(mockUser);

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    }

    return { error: null };
  };

  const signOut = async () => {
    setUser(null);

    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUp,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
