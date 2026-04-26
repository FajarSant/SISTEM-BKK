'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, GraduationCap, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Validasi redirect path untuk keamanan
  const nextPath = useMemo(() => {
    const next = searchParams.get('redirect') || searchParams.get('next');
    if (!next) return '/';
    // Hanya allow internal paths
    if (!next.startsWith('/') || next.startsWith('//')) return '/';
    // Prevent open redirect vulnerability
    if (next.includes('://') || next.includes('\\')) return '/';
    return next;
  }, [searchParams]);

  const [nisn, setNisn] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Validasi NISN (hanya angka, 10 digit)
  const isValidNisn = (value: string) => {
    return /^\d{10}$/.test(value);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (submitting) return;
    
    // Validasi input
    if (!nisn.trim()) {
      toast.error('NISN harus diisi');
      return;
    }
    
    if (!isValidNisn(nisn.trim())) {
      toast.error('NISN harus 10 digit angka');
      return;
    }
    
    if (!password.trim()) {
      toast.error('Password harus diisi');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          nisn: nisn.trim(), 
          password: password.trim() 
        }),
      });

      let json;
      try {
        json = await res.json();
      } catch {
        json = null;
      }

      if (!res.ok || !json?.success) {
        const errorMsg = json?.message || 'NISN atau password salah';
        toast.error(errorMsg);
        
        // Clear password on error
        setPassword('');
        return;
      }

      toast.success('Login berhasil! Mengalihkan...');
      
      // Refresh session dan redirect
      router.refresh();
      
      // Small delay to ensure session is set
      setTimeout(() => {
        router.push(nextPath);
      }, 100);
      
    } catch (err) {
      console.error('Login error:', err);
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan sistem';
      toast.error(msg);
      setPassword('');
    } finally {
      setSubmitting(false);
    }
  };

  // Demo credentials untuk testing (opsional)
  const fillDemoAdmin = () => {
    setNisn('1111111111');
    setPassword('admin123');
  };

  const fillDemoSiswa = () => {
    setNisn('1234567890');
    setPassword('siswa123');
  };

  const fillDemoAlumni = () => {
    setNisn('2022123456');
    setPassword('alumni123');
  };

  return (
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
                  onChange={(e) => setNisn(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="h-12 rounded-2xl"
                  disabled={submitting}
                />
                <p className="text-[11px] text-slate-400 font-medium">
                  NISN 10 digit (angka saja)
                </p>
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
                    disabled={submitting}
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
                disabled={submitting || !nisn || !password}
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

            {/* Demo Credentials (Hanya untuk development) */}
            {process.env.NODE_ENV !== 'production' && (
              <div className="mt-8 pt-6 border-t">
                <p className="text-xs text-center text-slate-400 mb-3">Demo Akun (Development Only)</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <button
                    type="button"
                    onClick={fillDemoAdmin}
                    className="text-xs px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={fillDemoSiswa}
                    className="text-xs px-3 py-1.5 rounded-full bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                  >
                    Siswa
                  </button>
                  <button
                    type="button"
                    onClick={fillDemoAlumni}
                    className="text-xs px-3 py-1.5 rounded-full bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors"
                  >
                    Alumni
                  </button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}