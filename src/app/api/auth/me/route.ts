// app/api/auth/me/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseAdmin';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';

export const runtime = 'nodejs';

interface ApiResponse<T = unknown> {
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
  telepon: string | null;
  alamat: string | null;
  bio?: string | null;
  tanggal_lahir?: string | null;
  jenis_kelamin?: 'L' | 'P' | null;
  angkatan: number | null;
  jurusan: string | null;
  status_saat_ini: string;
  is_active: boolean;
  dibuat_pada?: string;
  diperbarui_pada?: string;
}

// Type untuk response dari Supabase
interface PenggunaRow {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: string;
  telepon: string | null;
  alamat: string | null;
  bio: string | null;
  tanggal_lahir: string | null;
  jenis_kelamin: 'L' | 'P' | null;
  angkatan: number | null;
  jurusan: string | null;
  status_saat_ini: string;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
}

// Type untuk response data yang akan dikirim ke client
interface AuthMeResponse {
  pengguna: UserData;
}

interface UpdateProfileBody {
  telepon?: string | null;
  alamat?: string | null;
  bio?: string | null;
  tanggal_lahir?: string | null;
  jenis_kelamin?: 'L' | 'P' | null;
  angkatan?: number | null;
  jurusan?: string | null;
  status_saat_ini?: string;
}

export async function GET(req: NextRequest): Promise<NextResponse<ApiResponse<AuthMeResponse>>> {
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
      .select('id, nisn, nama, email, peran, telepon, alamat, bio, tanggal_lahir, jenis_kelamin, angkatan, jurusan, status_saat_ini, is_active, dibuat_pada, diperbarui_pada')
      .eq('id', session.pengguna_id)
      .single<PenggunaRow>();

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

    const responseData: AuthMeResponse = {
      pengguna: mapToUserData(pengguna)
    };

    return NextResponse.json({
      success: true,
      message: 'OK',
      data: responseData,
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

export async function PUT(req: NextRequest): Promise<NextResponse<ApiResponse<UserData>>> {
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

    const body = await req.json() as UpdateProfileBody;
    const {
      telepon,
      alamat,
      bio,
      tanggal_lahir,
      jenis_kelamin,
      angkatan,
      jurusan,
      status_saat_ini
    } = body;

    const supabase = createAdminClient();
    
    // Build update object hanya dengan field yang dikirim
    const updateData: Partial<PenggunaRow> = {
      diperbarui_pada: new Date().toISOString(),
    };
    
    if (telepon !== undefined) updateData.telepon = telepon;
    if (alamat !== undefined) updateData.alamat = alamat;
    if (bio !== undefined) updateData.bio = bio;
    if (tanggal_lahir !== undefined) updateData.tanggal_lahir = tanggal_lahir;
    if (jenis_kelamin !== undefined) updateData.jenis_kelamin = jenis_kelamin;
    if (angkatan !== undefined) updateData.angkatan = angkatan;
    if (jurusan !== undefined) updateData.jurusan = jurusan;
    if (status_saat_ini !== undefined) updateData.status_saat_ini = status_saat_ini;
    
    const { data: updatedUser, error } = await supabase
      .from('pengguna')
      .update(updateData)
      .eq('id', session.pengguna_id)
      .select()
      .single<PenggunaRow>();

    if (error || !updatedUser) {
      console.error('[Auth/Me] Update error:', error);
      return NextResponse.json(
        { 
          success: false, 
          message: 'Failed to update profile',
          error: error?.message 
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully',
      data: mapToUserData(updatedUser),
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

function mapToUserData(pengguna: PenggunaRow): UserData {
  return {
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
    diperbarui_pada: pengguna.diperbarui_pada,
  };
}