'use client';

import { Suspense, lazy } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { NavbarSkeleton } from './NavbarSkeleton';
import { DesktopNav } from './DesktopNav';
import { MobileNav } from './MobileNav';

const UserDropdown = lazy(() => import('./UserDropdown').then(mod => ({ default: mod.UserDropdown })));
const AuthButtons = lazy(() => import('./AuthButtons').then(mod => ({ default: mod.AuthButtons })));

const NAV_LINKS = [
  { name: "Beranda", href: "/" },
  { name: "Lowongan", href: "/lowongan" },
  { name: "Mitra Industri", href: "/perusahaan" },
  { name: "Tentang", href: "/tentang" },
];

export default function Navbar() {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();

  if (isLoading) return <NavbarSkeleton />;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="bg-linear-to-br from-primary to-primary/80 p-2 rounded-xl shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl tracking-tight">
                BKK SMK
              </span>
              <span className="text-[9px] font-bold tracking-wide text-primary/70 uppercase hidden sm:block">
                Empowering Futures
              </span>
            </div>
          </Link>

          <DesktopNav navLinks={NAV_LINKS} pathname={pathname} />

          <div className="hidden md:flex items-center gap-3">
            <Suspense fallback={<div className="w-20 h-9 bg-slate-100 rounded-lg animate-pulse" />}>
              {user ? <UserDropdown user={user} /> : <AuthButtons />}
            </Suspense>
          </div>

          <MobileNav navLinks={NAV_LINKS} pathname={pathname} user={user} />
        </div>
      </div>
    </header>
  );
}