// components/Navbar/UserDropdown.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, User, Briefcase, Bookmark, Settings, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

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
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-medium text-sm">
            {user.nama.charAt(0).toUpperCase()}
          </span>
        </div>
        <span className="text-sm font-medium hidden lg:block">{user.nama}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-2 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-4 py-3 border-b">
              <p className="text-sm font-medium">{user.nama}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
              <p className="text-xs text-primary mt-1 capitalize">{user.peran}</p>
            </div>

            <Link
              href="/profil"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <User className="w-4 h-4" />
              Profil Saya
            </Link>

            <Link
              href="/lamaran-saya"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Briefcase className="w-4 h-4" />
              Lamaran Saya
            </Link>

            <Link
              href="/lowongan-tersimpan"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Bookmark className="w-4 h-4" />
              Lowongan Tersimpan
            </Link>

            {user.peran === 'admin' && (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-t"
              >
                <Settings className="w-4 h-4" />
                Dashboard Admin
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors border-t"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  );
}