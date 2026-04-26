// components/Navbar/DesktopNav.tsx
'use client';

import Link from 'next/link';
import { LucideIcon } from 'lucide-react';

interface NavLink {
  name: string;
  href: string;
  icon: LucideIcon | null;
}

interface DesktopNavProps {
  navLinks: NavLink[];
  pathname: string;
}

export function DesktopNav({ navLinks, pathname }: DesktopNavProps) {
  return (
    <nav className="hidden md:flex items-center gap-6">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive ? 'text-primary border-b-2 border-primary' : 'text-gray-600'
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}