// components/Navbar/AuthButtons.tsx
'use client';

import Link from 'next/link';

export function AuthButtons() {
  return (
    <div className="flex items-center gap-3">
      <Link
        href="/login"
        className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
      >
        Masuk
      </Link>
      <Link
        href="/register"
        className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
      >
        Daftar
      </Link>
    </div>
  );
}