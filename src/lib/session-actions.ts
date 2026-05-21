// lib/session-actions.ts
'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createSessionToken, verifySessionToken, SESSION_COOKIE_NAME, type SessionPayload } from './session';

/**
 * Set session cookie setelah user berhasil login
 * @param pengguna_id - ID pengguna dari database
 * @param nama - Nama pengguna
 * @param email - Email pengguna
 * @param peran - Role pengguna (admin, siswa, alumni)
 */
export async function setSessionCookie(pengguna_id: string, nama: string, email: string, peran: string) {
  const token = createSessionToken({ pengguna_id, nama, email, peran });
  const cookieStore = await cookies();
  
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

/**
 * Get session payload dari cookie
 * @returns Session payload atau null jika tidak ada session
 */
export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  
  if (!token) return null;
  
  return verifySessionToken(token);
}

/**
 * Require session - redirect ke login jika tidak ada session
 * @returns Session payload (pasti ada)
 */
export async function requireSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  return session;
}

/**
 * Cek apakah user sudah login
 * @returns boolean
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return !!session;
}

/**
 * Hapus session cookie (logout)
 */
export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Logout - hapus session dan redirect ke login
 */
export async function logout() {
  await destroySession();
  redirect('/login');
}

/**
 * Get current user ID
 * @returns user ID atau null
 */
export async function getCurrentUserId(): Promise<string | null> {
  const session = await getSession();
  return session?.pengguna_id || null;
}

/**
 * Get current user name
 * @returns user name atau null
 */
export async function getCurrentUserName(): Promise<string | null> {
  const session = await getSession();
  return session?.nama || null;
}

/**
 * Get current user email
 * @returns user email atau null
 */
export async function getCurrentUserEmail(): Promise<string | null> {
  const session = await getSession();
  return session?.email || null;
}

/**
 * Get current user role
 * @returns role atau null
 */
export async function getCurrentUserRole(): Promise<string | null> {
  const session = await getSession();
  return session?.peran || null;
}

/**
 * Cek apakah user adalah admin
 * @returns boolean
 */
export async function isAdmin(): Promise<boolean> {
  const session = await getSession();
  return session?.peran === 'admin' || session?.peran === 'ADMIN';
}

/**
 * Refresh session (extend expiration)
 * @returns boolean success
 */
export async function refreshSession(): Promise<boolean> {
  const session = await getSession();
  if (!session) return false;
  
  // Buat session baru dengan data yang sama
  await setSessionCookie(session.pengguna_id, session.nama, session.email, session.peran);
  return true;
}

/**
 * Get session expiration time
 * @returns Date object atau null
 */
export async function getSessionExpiration(): Promise<Date | null> {
  const session = await getSession();
  if (!session || !session.exp) return null;
  return new Date(session.exp * 1000);
}

/**
 * Cek apakah session akan segera expired (dalam X menit)
 * @param minutes - Batas waktu dalam menit
 * @returns boolean
 */
export async function isSessionExpiringSoon(minutes: number = 5): Promise<boolean> {
  const expiration = await getSessionExpiration();
  if (!expiration) return false;
  
  const now = new Date();
  const timeLeft = expiration.getTime() - now.getTime();
  const minutesLeft = timeLeft / (1000 * 60);
  
  return minutesLeft <= minutes;
}