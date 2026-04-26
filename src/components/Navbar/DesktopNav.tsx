'use client';

import Link from 'next/link';

interface DesktopNavProps {
  navLinks: Array<{ name: string; href: string; icon: any }>;
  pathname: string;
}

export const DesktopNav = ({ navLinks, pathname }: DesktopNavProps) => {
  return (
    <nav className="hidden md:flex items-center gap-1 lg:gap-2">
      {navLinks.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          className={`px-3 lg:px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
            pathname === link.href
              ? "text-primary bg-slate-50"
              : "text-muted-foreground hover:text-primary hover:bg-slate-50"
          }`}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
};