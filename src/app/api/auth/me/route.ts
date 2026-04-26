// app/api/auth/me/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseAdmin';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    // Debug: Log semua cookies
    const allCookies = req.cookies.getAll();
    console.log('=== DEBUG /api/auth/me ===');
    console.log('All cookies:', allCookies.map(c => ({ name: c.name, hasValue: !!c.value })));
    
    // Ambil token dari cookie
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    console.log('Session cookie name:', SESSION_COOKIE_NAME);
    console.log('Token exists:', !!token);
    
    if (!token) {
      console.log('No token found');
      return NextResponse.json(
        { success: false, message: 'Unauthorized - No session token' },
        { status: 401 }
      );
    }

    // Verifikasi token
    const session = verifySessionToken(token);
    console.log('Session verified:', !!session);
    
    if (!session) {
      console.log('Invalid session token');
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Invalid session' },
        { status: 401 }
      );
    }

    console.log('Session payload:', {
      pengguna_id: session.pengguna_id,
      peran: session.peran,
      exp: session.exp,
    });

    const supabase = createAdminClient();
    
    // Ambil data user dari database
    const { data: pengguna, error } = await supabase
      .from('pengguna')
      .select('id, nisn, nama, email, peran, telepon, alamat, angkatan, jurusan, status_saat_ini, is_active')
      .eq('id', session.pengguna_id)
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { success: false, message: 'User not found', error: error.message },
        { status: 404 }
      );
    }

    if (!pengguna) {
      console.log('User not found for ID:', session.pengguna_id);
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    console.log('User found:', pengguna.nama);
    console.log('=== END DEBUG ===');

    return NextResponse.json({
      success: true,
      message: 'OK',
      data: {
        pengguna: {
          id: pengguna.id,
          nisn: pengguna.nisn,
          nama: pengguna.nama,
          email: pengguna.email,
          peran: pengguna.peran,
          telepon: pengguna.telepon,
          alamat: pengguna.alamat,
          angkatan: pengguna.angkatan,
          jurusan: pengguna.jurusan,
          status_saat_ini: pengguna.status_saat_ini,
          is_active: pengguna.is_active,
        },
      },
    });
    
  } catch (error) {
    console.error('Auth me error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}