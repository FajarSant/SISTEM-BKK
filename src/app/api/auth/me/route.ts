import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseAdmin';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';

export const runtime = 'nodejs';

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

interface UserData {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: string;
  telepon: string;
  alamat: string;
  angkatan: number;
  jurusan: string;
  status_saat_ini: string;
  is_active: boolean;
}

export async function GET(req: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - No session token' },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);
    
    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Invalid session' },
        { status: 401 }
      );
    }

    const supabase = createAdminClient();
    const { data: pengguna, error } = await supabase
      .from('pengguna')
      .select('id, nisn, nama, email, peran, telepon, alamat, angkatan, jurusan, status_saat_ini, is_active')
      .eq('id', session.pengguna_id)
      .single();

    if (error || !pengguna) {
      console.error('[Auth/Me] User not found:', { 
        userId: session.pengguna_id, 
        error: error?.message 
      });
      
      return NextResponse.json(
        { 
          success: false, 
          message: 'User not found',
          error: error?.message 
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'OK',
      data: { pengguna: mapToUserData(pengguna) },
    });
    
  } catch (error) {
    console.error('[Auth/Me] Unexpected error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Internal server error';
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? errorMessage : undefined
      },
      { status: 500 }
    );
  }
}

function mapToUserData(pengguna: any): UserData {
  return {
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
  };
}