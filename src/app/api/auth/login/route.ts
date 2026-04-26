import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseAdmin';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/session';
import { loginSchema } from '@/utils/validator';
import { handleError, AppError } from '@/utils/error-handler';

export const runtime = 'nodejs';

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nisn, password } = loginSchema.parse(body);

    const supabase = createAdminClient();

    const { data: isValid, error: verifyError } = await supabase.rpc('verify_password', {
      p_nisn: nisn,
      p_password: password,
    });

    if (verifyError) throw verifyError;
    if (!isValid) throw new AppError('NISN atau password salah', 401);

    const { data: pengguna, error: penggunaError } = await supabase
      .from('pengguna')
      .select('id, nama_lengkap, peran, nisn')
      .eq('nisn', nisn)
      .single();

    if (penggunaError) throw penggunaError;
    if (!pengguna) throw new AppError('NISN atau password salah', 401);

    const token = createSessionToken(
      { pengguna_id: pengguna.id, peran: pengguna.peran },
      { maxAgeSeconds: SESSION_MAX_AGE_SECONDS }
    );

    const res = NextResponse.json({
      success: true,
      message: 'Login berhasil',
      data: { pengguna },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MAX_AGE_SECONDS,
    });

    return res;
  } catch (error) {
    return handleError(error);
  }
}

