'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const AuthButtons = () => {
  return (
    <>
      <Button variant="ghost" size="sm" asChild className="font-medium">
        <Link href="/login">Masuk</Link>
      </Button>
      <Button size="sm" asChild className="font-medium shadow-md shadow-primary/20">
        <Link href="/register">Daftar</Link>
      </Button>
    </>
  );
};