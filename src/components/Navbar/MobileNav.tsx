'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, LayoutDashboard, User, Briefcase, LogOut, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

interface MobileNavProps {
  navLinks: Array<{ name: string; href: string; icon: any }>;
  pathname: string;
  user: any;
}

export const MobileNav = ({ navLinks, pathname, user }: MobileNavProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();

  const getUserInitials = () => {
    if (!user?.nama) return "U";
    return user.nama.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);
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

  return (
    <>
      <button
        className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-all duration-200"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-40 overflow-y-auto animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-4 space-y-4">
            {/* Navigation Links */}
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    pathname === link.href
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <GraduationCap className="w-5 h-5" />
                  {link.name}
                </Link>
              ))}
            </nav>

            {!user ? (
              <div className="space-y-2 pt-4 border-t">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/login" onClick={() => setIsOpen(false)}>Masuk</Link>
                </Button>
                <Button className="w-full" asChild>
                  <Link href="/register" onClick={() => setIsOpen(false)}>Daftar</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4 pt-4 border-t">
                {/* User Info */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className={`w-10 h-10 rounded-full ${roleBadge.bg} flex items-center justify-center font-bold text-white`}>
                    {getUserInitials()}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{user.nama}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                    <span className={`text-[10px] font-medium ${roleBadge.text} ${roleBadge.bg} px-2 py-0.5 rounded-full mt-1 inline-block`}>
                      {roleBadge.label}
                    </span>
                  </div>
                </div>

                {/* User Menu */}
                <div className="space-y-1">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-slate-50 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <Link
                    href="/profile"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-slate-50 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <User className="w-4 h-4" />
                    Profil Saya
                  </Link>
                  <Link
                    href="/lamaran-saya"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-slate-50 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <Briefcase className="w-4 h-4" />
                    Lamaran Saya
                  </Link>
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    setIsOpen(false);
                    logout();
                  }}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg w-full transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Keluar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};