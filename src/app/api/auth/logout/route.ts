// app/api/auth/me/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseAdmin';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    // Ambil token dari cookie
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Unauthorized - No session token' 
        },
        { status: 401 }
      );
    }

    // Verifikasi token
    const session = verifySessionToken(token);
    
    if (!session) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Unauthorized - Invalid or expired session' 
        },
        { status: 401 }
      );
    }

    const supabase = createAdminClient();
    
    // Ambil data user dari database
    const { data: pengguna, error } = await supabase
      .from('pengguna')
      .select(`
        id,
        nisn,
        nama,
        email,
        peran,
        telepon,
        alamat,
        bio,
        tanggal_lahir,
        jenis_kelamin,
        angkatan,
        jurusan,
        status_saat_ini,
        is_active,
        dibuat_pada
      `)
      .eq('id', session.pengguna_id)
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { 
          success: false, 
          message: 'User not found' 
        },
        { status: 404 }
      );
    }

    if (!pengguna) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'User not found' 
        },
        { status: 404 }
      );
    }

    // Return data user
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
          bio: pengguna.bio,
          tanggal_lahir: pengguna.tanggal_lahir,
          jenis_kelamin: pengguna.jenis_kelamin,
          angkatan: pengguna.angkatan,
          jurusan: pengguna.jurusan,
          status_saat_ini: pengguna.status_saat_ini,
          is_active: pengguna.is_active,
          dibuat_pada: pengguna.dibuat_pada,
        },
      },
    });
    
  } catch (error) {
    console.error('Auth me error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}