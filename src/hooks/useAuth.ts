// hooks/useAuth.ts
'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: string;
  telepon?: string;
  alamat?: string;
  angkatan?: number;
  jurusan?: string;
  status_saat_ini?: string;
  is_active: boolean;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  });
  const router = useRouter();

  const fetchUser = useCallback(async () => {
    try {
      console.log('Fetching user...');
      
      const response = await fetch('/api/auth/me', {
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
        },
      });
      
      console.log('Response status:', response.status);
      
      const data = await response.json();
      console.log('Response data:', data);

      if (response.ok && data.success) {
        setState({
          user: data.data.pengguna,
          isLoading: false,
          error: null,
        });
      } else {
        setState({
          user: null,
          isLoading: false,
          error: data.message || 'Unauthorized',
        });
      }
    } catch (error) {
      console.error('Fetch user error:', error);
      setState({
        user: null,
        isLoading: false,
        error: 'Failed to fetch user',
      });
    }
  }, []);

  const login = async (nisn: string, password: string) => {
    try {
      console.log('Login attempt...');
      
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nisn, password }),
      });

      const data = await response.json();
      console.log('Login response:', { status: response.status, success: data.success });

      if (response.ok && data.success) {
        await fetchUser();
        router.push('/dashboard');
        router.refresh();
        return { success: true, data: data.data };
      } else {
        return { success: false, error: data.message || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  };

  const logout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      });

      const data = await response.json();

      if (data.success) {
        setState({ user: null, isLoading: false, error: null });
        router.push('/login');
        router.refresh();
        return { success: true };
      } else {
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: 'Logout failed' };
    }
  };

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return {
    user: state.user,
    isLoading: state.isLoading,
    error: state.error,
    login,
    logout,
    refetch: fetchUser,
  };
}