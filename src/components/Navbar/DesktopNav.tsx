'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface NavLink {
  name: string;
  href: string;
}

interface DesktopNavProps {
  navLinks: NavLink[];
  pathname: string;
}

export function DesktopNav({ navLinks, pathname }: DesktopNavProps) {
  return (
    <nav className="hidden md:flex items-center gap-1 lg:gap-2">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        
        return (
          <Link
            key={link.name}
            href={link.href}
            className={cn(
              "relative px-3 py-2 rounded-lg text-sm font-medium transition-all",
              "hover:bg-accent hover:text-accent-foreground",
              isActive 
                ? "text-primary bg-primary/10" 
                : "text-muted-foreground"
            )}
          >
            {link.name}
            {isActive && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}