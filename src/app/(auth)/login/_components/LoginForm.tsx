'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, GraduationCap, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextPath = useMemo(() => {
    const next = searchParams.get('next');
    if (!next) return '/';
    if (!next.startsWith('/')) return '/';
    return next;
  }, [searchParams]);

  const [nisn, setNisn] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    try {
      setSubmitting(true);

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nisn, password }),
      });

      const json = await res.json().catch(() => null);

      if (!res.ok || !json?.success) {
        toast.error(json?.message || 'Login gagal');
        return;
      }

      toast.success('Login berhasil');
      router.replace(nextPath);
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan sistem';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-6 py-16">
        <div className="mx-auto max-w-md">
          <Card className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-10 pb-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-primary to-primary/80 p-3 rounded-2xl shadow-lg shadow-primary/20">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-2xl font-black tracking-tight">Masuk</CardTitle>
                  <CardDescription className="font-medium">
                    Gunakan NISN dan password untuk melanjutkan.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-10 pt-4">
              <form onSubmit={onSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nisn" className="text-xs font-black uppercase tracking-widest text-slate-500">
                    NISN
                  </Label>
                  <Input
                    id="nisn"
                    inputMode="numeric"
                    autoComplete="username"
                    placeholder="Contoh: 1234567890"
                    value={nisn}
                    onChange={(e) => setNisn(e.target.value)}
                    className="h-12 rounded-2xl"
                  />
                  <p className="text-[11px] text-slate-400 font-medium">NISN 10 digit (angka saja).</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-slate-500">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Masukkan password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 rounded-2xl pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-2xl font-bold shadow-md shadow-primary/20"
                >
                  {submitting ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Memproses...
                    </span>
                  ) : (
                    'Masuk'
                  )}
                </Button>

                <div className="text-center text-sm text-slate-500 font-medium">
                  Belum punya akun?{' '}
                  <Link href="/register" className="text-primary font-black hover:underline">
                    Daftar
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}

