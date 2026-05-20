// app/api/pengguna/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { verifySessionToken } from '@/lib/session';
import { z } from 'zod';
import bcrypt from 'bcryptjs';

// Enum untuk peran pengguna
const peranPenggunaEnum = z.enum(['admin', 'siswa', 'alumni', 'guru']);

// Enum untuk status pekerjaan
const statusPekerjaanEnum = z.enum(['SEKOLAH', 'KULIAH', 'BEKERJA', 'MENGANGGUR', 'MAGANG']);

// Schema validasi untuk create
const createPenggunaSchema = z.object({
  nisn: z.string().min(1, 'NISN wajib diisi').max(20, 'NISN maksimal 20 karakter'),
  nama: z.string().min(1, 'Nama wajib diisi').max(100, 'Nama maksimal 100 karakter'),
  email: z.string().email('Format email tidak valid').max(100, 'Email maksimal 100 karakter'),
  kata_sandi: z.string().min(6, 'Password minimal 6 karakter').optional(),
  peran: peranPenggunaEnum.default('siswa'),
  telepon: z.string().max(15, 'Telepon maksimal 15 karakter').optional().nullable(),
  alamat: z.string().optional().nullable(),
  bio: z.string().optional().nullable(),
  tanggal_lahir: z.coerce.date().optional().nullable(),
  jenis_kelamin: z.enum(['L', 'P']).optional().nullable(),
  angkatan: z.number().min(1900).max(new Date().getFullYear()).optional().nullable(),
  jurusan: z.string().max(50).optional().nullable(),
  status_saat_ini: statusPekerjaanEnum.default('SEKOLAH'),
  is_active: z.boolean().default(true),
});

// Schema validasi untuk update
const updatePenggunaSchema = z.object({
  nisn: z.string().max(20).optional(),
  nama: z.string().max(100).optional(),
  email: z.string().email('Format email tidak valid').max(100).optional(),
  kata_sandi: z.string().min(6, 'Password minimal 6 karakter').optional(),
  peran: peranPenggunaEnum.optional(),
  telepon: z.string().max(15).optional().nullable(),
  alamat: z.string().optional().nullable(),
  bio: z.string().optional().nullable(),
  tanggal_lahir: z.coerce.date().optional().nullable(),
  jenis_kelamin: z.enum(['L', 'P']).optional().nullable(),
  angkatan: z.number().min(1900).max(new Date().getFullYear()).optional().nullable(),
  jurusan: z.string().max(50).optional().nullable(),
  status_saat_ini: statusPekerjaanEnum.optional(),
  is_active: z.boolean().optional(),
});

// Helper untuk format response (tanpa password)
function formatResponse(data: any) {
  const { kata_sandi, ...rest } = data;
  return {
    ...rest,
    tanggal_lahir: data.tanggal_lahir,
    dibuat_pada: data.dibuat_pada,
    diperbarui_pada: data.diperbarui_pada,
  };
}

// GET: Ambil data pengguna
export async function GET(request: NextRequest) {
  try {
    // Verifikasi session
    const sessionToken = request.cookies.get('bkk_session')?.value;
    if (!sessionToken) {
      return NextResponse.json({ error: 'Tidak terautentikasi' }, { status: 401 });
    }

    const session = verifySessionToken(sessionToken);
    if (!session) {
      return NextResponse.json({ error: 'Session tidak valid' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const peran = searchParams.get('peran');
    const status = searchParams.get('status'); // <-- TAMBAHKAN INI
    const isActive = searchParams.get('is_active');
    const angkatan = searchParams.get('angkatan');

    const supabase = await createClient();

    // Jika mencari berdasarkan ID
    if (id) {
      const { data, error } = await supabase
        .from('pengguna')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        return NextResponse.json({ error: 'Pengguna tidak ditemukan' }, { status: 404 });
      }

      // Check authorization: hanya admin atau user sendiri yang bisa melihat detail
      if (session.peran !== 'admin' && session.pengguna_id !== id) {
        return NextResponse.json({ error: 'Tidak memiliki akses' }, { status: 403 });
      }

      return NextResponse.json({
        success: true,
        data: formatResponse(data),
      });
    }

    // Hanya admin yang bisa melihat semua data
    if (session.peran !== 'admin') {
      return NextResponse.json({ error: 'Tidak memiliki akses' }, { status: 403 });
    }

    // Pagination untuk list pengguna
    const offset = (page - 1) * limit;
    
    let query = supabase
      .from('pengguna')
      .select('*', { count: 'exact' })
      .order('dibuat_pada', { ascending: false });

    if (search) {
      query = query.or(`nama.ilike.%${search}%,email.ilike.%${search}%,nisn.ilike.%${search}%`);
    }

    if (peran) {
      query = query.eq('peran', peran);
    }

    // TAMBAHKAN FILTER STATUS
    if (status) {
      query = query.eq('status_saat_ini', status);
    }

    if (isActive) {
      query = query.eq('is_active', isActive === 'true');
    }

    if (angkatan) {
      query = query.eq('angkatan', parseInt(angkatan));
    }

    const { data, error, count } = await query.range(offset, offset + limit - 1);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data: data?.map(formatResponse) || [],
      pagination: {
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit),
      },
    });

  } catch (error) {
    console.error('Error GET pengguna:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// POST: Buat pengguna baru
export async function POST(request: NextRequest) {
  try {
    // Verifikasi session
    const sessionToken = request.cookies.get('bkk_session')?.value;
    if (!sessionToken) {
      return NextResponse.json({ error: 'Tidak terautentikasi' }, { status: 401 });
    }

    const session = verifySessionToken(sessionToken);
    if (!session) {
      return NextResponse.json({ error: 'Session tidak valid' }, { status: 401 });
    }

    // Hanya admin yang bisa membuat pengguna baru
    if (session.peran !== 'admin') {
      return NextResponse.json({ error: 'Hanya admin yang bisa membuat pengguna baru' }, { status: 403 });
    }

    const body = await request.json();
    
    // Validasi input
    const validation = createPenggunaSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { 
          error: 'Data tidak valid', 
          details: validation.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Check jika email sudah terdaftar
    const { data: existingEmail } = await supabase
      .from('pengguna')
      .select('email')
      .eq('email', validation.data.email)
      .single();

    if (existingEmail) {
      return NextResponse.json({ error: 'Email sudah terdaftar' }, { status: 400 });
    }

    // Check jika NISN sudah terdaftar
    const { data: existingNisn } = await supabase
      .from('pengguna')
      .select('nisn')
      .eq('nisn', validation.data.nisn)
      .single();

    if (existingNisn) {
      return NextResponse.json({ error: 'NISN sudah terdaftar' }, { status: 400 });
    }

    // Hash password jika ada
    let hashedPassword = null;
    if (validation.data.kata_sandi) {
      hashedPassword = await bcrypt.hash(validation.data.kata_sandi, 10);
    }

    // Create new pengguna
    const { data: pengguna, error } = await supabase
      .from('pengguna')
      .insert({
        ...validation.data,
        kata_sandi: hashedPassword,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data: formatResponse(pengguna),
      message: 'Pengguna berhasil dibuat',
    }, { status: 201 });

  } catch (error) {
    console.error('Error POST pengguna:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// PUT: Update pengguna
export async function PUT(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get('bkk_session')?.value;
    if (!sessionToken) {
      return NextResponse.json({ error: 'Tidak terautentikasi' }, { status: 401 });
    }

    const session = verifySessionToken(sessionToken);
    if (!session) {
      return NextResponse.json({ error: 'Session tidak valid' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID diperlukan' }, { status: 400 });
    }

    const body = await request.json();
    
    // Validasi input
    const validation = updatePenggunaSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { 
          error: 'Data tidak valid', 
          details: validation.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message
          }))
        },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Check if record exists
    const { data: existingPengguna, error: findError } = await supabase
      .from('pengguna')
      .select('*')
      .eq('id', id)
      .single();

    if (findError || !existingPengguna) {
      return NextResponse.json({ error: 'Pengguna tidak ditemukan' }, { status: 404 });
    }

    // Check authorization
    if (session.peran !== 'admin' && session.pengguna_id !== id) {
      return NextResponse.json({ error: 'Tidak memiliki akses' }, { status: 403 });
    }

    // Check unique email (if email is being updated)
    if (validation.data.email && validation.data.email !== existingPengguna.email) {
      const { data: emailExists } = await supabase
        .from('pengguna')
        .select('email')
        .eq('email', validation.data.email)
        .neq('id', id)
        .single();

      if (emailExists) {
        return NextResponse.json({ error: 'Email sudah digunakan oleh pengguna lain' }, { status: 400 });
      }
    }

    // Check unique NISN (if NISN is being updated)
    if (validation.data.nisn && validation.data.nisn !== existingPengguna.nisn) {
      const { data: nisnExists } = await supabase
        .from('pengguna')
        .select('nisn')
        .eq('nisn', validation.data.nisn)
        .neq('id', id)
        .single();

      if (nisnExists) {
        return NextResponse.json({ error: 'NISN sudah digunakan oleh pengguna lain' }, { status: 400 });
      }
    }

    // Hash password if being updated
    const updateData: any = { ...validation.data };
    if (updateData.kata_sandi) {
      updateData.kata_sandi = await bcrypt.hash(updateData.kata_sandi, 10);
    }

    // Update data
    const { data: pengguna, error } = await supabase
      .from('pengguna')
      .update({
        ...updateData,
        diperbarui_pada: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data: formatResponse(pengguna),
      message: 'Pengguna berhasil diupdate',
    });

  } catch (error) {
    console.error('Error PUT pengguna:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// DELETE: Hapus pengguna
export async function DELETE(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get('bkk_session')?.value;
    if (!sessionToken) {
      return NextResponse.json({ error: 'Tidak terautentikasi' }, { status: 401 });
    }

    const session = verifySessionToken(sessionToken);
    if (!session) {
      return NextResponse.json({ error: 'Session tidak valid' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID diperlukan' }, { status: 400 });
    }

    const supabase = await createClient();

    // Check if record exists
    const { data: existingPengguna, error: findError } = await supabase
      .from('pengguna')
      .select('peran')
      .eq('id', id)
      .single();

    if (findError || !existingPengguna) {
      return NextResponse.json({ error: 'Pengguna tidak ditemukan' }, { status: 404 });
    }

    // Hanya admin yang bisa menghapus, dan tidak bisa menghapus diri sendiri
    if (session.peran !== 'admin') {
      return NextResponse.json({ error: 'Hanya admin yang bisa menghapus data' }, { status: 403 });
    }

    if (session.pengguna_id === id) {
      return NextResponse.json({ error: 'Tidak dapat menghapus akun sendiri' }, { status: 400 });
    }

    const { error } = await supabase
      .from('pengguna')
      .delete()
      .eq('id', id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Pengguna berhasil dihapus',
    });

  } catch (error) {
    console.error('Error DELETE pengguna:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}