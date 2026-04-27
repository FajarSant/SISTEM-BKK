// hooks/useSession.ts (Client-side hook)
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface SessionUser {
  pengguna_id: string;
  peran: string;
}

export function useSession() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const json = await res.json();
      
      if (json.success && json.data) {
        setUser(json.data);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/login');
    router.refresh();
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    isAdmin: user?.peran === 'ADMIN',
    logout,
    refresh: checkSession,
  };
}