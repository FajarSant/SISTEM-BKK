'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, User, Briefcase, Bookmark, Settings, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Swal from 'sweetalert2';

interface UserDropdownProps {
  user: {
    id: string;
    nama: string;
    email: string;
    peran: string;
  };
}

export function UserDropdown({ user }: UserDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'Apakah Anda yakin?',
      text: "Anda akan keluar dari akun Anda",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, Keluar',
      cancelButtonText: 'Batal',
      reverseButtons: true,
      customClass: {
        popup: 'rounded-xl',
        title: 'text-lg font-semibold',
        confirmButton: 'bg-red-600 hover:bg-red-700 focus:ring-red-600',
        cancelButton: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-600',
      }
    });

    if (result.isConfirmed) {
      try {
        await logout();
        setIsOpen(false);
        
        await Swal.fire({
          title: 'Berhasil Keluar!',
          text: 'Anda telah berhasil keluar dari akun',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: 'rounded-xl',
          }
        });
        
        router.push('/login');
        router.refresh(); 
      } catch (error) {
        Swal.fire({
          title: 'Error!',
          text: 'Gagal keluar dari akun. Silakan coba lagi.',
          icon: 'error',
          confirmButtonText: 'OK',
          customClass: {
            popup: 'rounded-xl',
            confirmButton: 'bg-red-600 hover:bg-red-700',
          }
        });
      }
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-medium text-sm">
            {user.nama.charAt(0).toUpperCase()}
          </span>
        </div>
        <span className="text-sm font-medium hidden lg:block">{user.nama}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-2 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-3 border-b">
            <p className="text-sm font-medium truncate">{user.nama}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
            <p className="text-xs text-primary mt-1 capitalize">{user.peran}</p>
          </div>

          <Link
            href="/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <User className="w-4 h-4" />
            Profil Saya
          </Link>

          <Link
            href="/applications"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Briefcase className="w-4 h-4" />
            Lamaran Saya
          </Link>

          <Link
            href="/bookmarks"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Bookmark className="w-4 h-4" />
            Lowongan Tersimpan
          </Link>

          {user.peran === 'admin' && (
            <Link
              href="/admin/dashboard"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-t mt-1 pt-2"
            >
              <Settings className="w-4 h-4" />
              Dashboard Admin
            </Link>
          )}

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors border-t mt-1 pt-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}