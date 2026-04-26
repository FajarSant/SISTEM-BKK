// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseAdmin';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/session';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { nisn, password } = await req.json();

    console.log('Login attempt for NISN:', nisn);

    if (!nisn || !password) {
      return NextResponse.json(
        { success: false, message: 'NISN dan password diperlukan' },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();
    
    // Panggil fungsi login dari database
    const { data: userData, error: loginError } = await supabase.rpc('login', {
      p_nisn: nisn,
      p_password: password,
    });

    console.log('Login RPC result:', { 
      hasData: !!userData, 
      dataLength: userData?.length,
      error: loginError 
    });

    if (loginError) {
      console.error('Login RPC error:', loginError);
      return NextResponse.json(
        { success: false, message: 'Login gagal' },
        { status: 401 }
      );
    }

    if (!userData || userData.length === 0) {
      return NextResponse.json(
        { success: false, message: 'NISN atau password salah' },
        { status: 401 }
      );
    }

    const user = userData[0];
    
    // Create session token
    const sessionToken = createSessionToken({
      pengguna_id: user.user_id,
      peran: user.peran,
    });

    console.log('Session token created, length:', sessionToken.length);

    // Buat response
    const response = NextResponse.json({
      success: true,
      message: 'Login berhasil',
      data: {
        user: {
          id: user.user_id,
          nama: user.nama,
          peran: user.peran,
          email: user.email,
        },
      },
    });

    // Set cookie dengan konfigurasi yang benar
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: sessionToken,
      httpOnly: true,
      secure: false, // false untuk development (localhost)
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 hari
      path: '/',
    });

    console.log('Cookie set successfully');

    return response;
    
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}