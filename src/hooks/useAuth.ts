// src/hooks/useAuth.ts
import { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import Swal from 'sweetalert2';

export const useAuth = () => {
  const { user, isLoading, setUser, setLoading, logout: storeLogout } = useAuthStore();

  // Fetch user dari API (yang membaca cookie)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('/api/auth/me');
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Failed to fetch user:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [setUser, setLoading]);

  const login = async (nisn: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nisn, password }),
      });

      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        
        // Redirect ke dashboard
        window.location.href = '/dashboard';
        
        Swal.fire({
          title: 'Berhasil Login!',
          text: `Selamat datang, ${data.user.nama}`,
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
        
        return { success: true };
      } else {
        Swal.fire({
          title: 'Login Gagal!',
          text: data.message || 'NISN atau password salah',
          icon: 'error',
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: 'Terjadi kesalahan pada server',
        icon: 'error',
      });
      return { success: false, message: 'Server error' };
    }
  };

  const logout = async () => {
    const result = await Swal.fire({
      title: 'Apakah Anda yakin?',
      text: 'Anda akan keluar dari sistem BKK SMK',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, Keluar',
      cancelButtonText: 'Batal',
    });

    if (result.isConfirmed) {
      try {
        // Panggil API logout (yang akan hapus cookie)
        await fetch('/api/auth/logout', { method: 'POST' });
        
        // Clear store
        storeLogout();
        
        await Swal.fire({
          title: 'Berhasil Keluar!',
          text: 'Anda telah keluar dari sistem',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
        
        window.location.href = '/';
      } catch (error) {
        Swal.fire({
          title: 'Error!',
          text: 'Gagal logout. Silakan coba lagi.',
          icon: 'error',
        });
      }
    }
  };

  return { user, isLoading, login, logout };
};