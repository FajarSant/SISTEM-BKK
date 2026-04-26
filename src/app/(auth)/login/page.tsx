// app/login/page.tsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';
import LoginForm from './_components/LoginForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - BKK SMK',
  description: 'Masuk ke akun BKK SMK Anda menggunakan NISN dan password',
};

export default async function LoginPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  // Jika sudah login, redirect ke dashboard
  if (token) {
    const session = verifySessionToken(token);
    if (session) {
      // Redirect berdasarkan role
      const role = session.peran;
      if (role === 'admin') {
        redirect('/admin/dashboard');
      } else if (role === 'alumni') {
        redirect('/');
      } else {
        redirect('/');
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <LoginForm />
    </div>
  );
}