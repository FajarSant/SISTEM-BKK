'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, User, LayoutDashboard, Settings, HelpCircle, Briefcase, Star, FileText, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface UserDropdownProps {
  user: {
    id: number;
    nama: string;
    email: string;
    peran?: string;
    jurusan?: string;
  };
}

export const UserDropdown = ({ user }: UserDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getUserInitials = () => {
    if (!user?.nama) return "U";
    return user.nama.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  const getRoleBadge = () => {
    switch (user?.peran) {
      case "admin": return { bg: "bg-red-100", text: "text-red-700", label: "Admin" };
      case "alumni": return { bg: "bg-green-100", text: "text-green-700", label: "Alumni" };
      case "siswa": return { bg: "bg-blue-100", text: "text-blue-700", label: "Siswa" };
      default: return { bg: "bg-gray-100", text: "text-gray-700", label: "Pengguna" };
    }
  };

  const roleBadge = getRoleBadge();

  const menuItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", desc: "Lihat ringkasan aktivitas" },
    { href: "/profile", icon: User, label: "Profil Saya", desc: "Kelola informasi pribadi" },
    ...(user?.peran === 'siswa' ? [{ href: "/tracer-study", icon: FileText, label: "Tracer Study", desc: "Isi data tracer study" }] : []),
    { href: "/lamaran-saya", icon: Briefcase, label: "Lamaran Saya", desc: "Pantau status lamaran" },
    { href: "/lowongan-tersimpan", icon: Star, label: "Lowongan Tersimpan", desc: "Lowongan yang di-bookmark" },
    { href: "/settings", icon: Settings, label: "Pengaturan", desc: "Atur preferensi akun" },
    { href: "/bantuan", icon: HelpCircle, label: "Pusat Bantuan", desc: "Dapatkan bantuan" },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-2 py-1 rounded-full hover:bg-slate-100 transition-all duration-200"
      >
        <div className={`w-9 h-9 rounded-full ${roleBadge.bg} text-white flex items-center justify-center font-bold text-sm`}>
          {getUserInitials()}
        </div>
        <div className="flex flex-col items-start">
          <span className="text-sm font-medium text-slate-900">{user.nama}</span>
          <span className={`text-[10px] font-medium ${roleBadge.text} ${roleBadge.bg} px-1.5 py-0.5 rounded-full`}>
            {roleBadge.label}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white border rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="px-4 py-3 border-b bg-linear-to-r from-slate-50 to-white rounded-t-xl">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full ${roleBadge.bg} flex items-center justify-center font-bold text-lg text-white`}>
                {getUserInitials()}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900">{user.nama}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className={`text-[10px] font-medium ${roleBadge.text} ${roleBadge.bg} px-2 py-0.5 rounded-full`}>
                    {roleBadge.label}
                  </span>
                  {user.jurusan && (
                    <span className="text-[10px] font-medium bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                      {user.jurusan}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2 max-h-96 overflow-y-auto">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-slate-50 transition-colors group"
                onClick={() => setIsOpen(false)}
              >
                <item.icon className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
                <div>
                  <p className="font-medium text-slate-700 group-hover:text-primary transition-colors">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Logout Button */}
          <div className="border-t my-1" />
          <button
            onClick={() => {
              setIsOpen(false);
              logout();
            }}
            className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-red-50 transition-colors w-full text-left group"
          >
            <LogOut className="w-4 h-4 text-red-400 group-hover:text-red-500 transition-colors" />
            <div>
              <p className="font-medium text-red-600">Keluar</p>
              <p className="text-xs text-slate-400">Akhiri sesi Anda</p>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};