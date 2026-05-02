// app/api/riwayat-status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { verifySessionToken } from '@/lib/session';
import { z, ZodError } from 'zod';

// Types untuk response data
interface Pengguna {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: string;
  telepon: string | null;
  angkatan: number | null;
  jurusan: string | null;
  is_active: boolean;
  status_saat_ini: string;
  riwayat_status: RiwayatStatusDetail[];
}

interface RiwayatStatusDetail {
  id: string;
  pengguna_id: string;
  status_baru: string;
  status_lama: string | null;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  tanggal_mulai_kerja: string | null;
  nama_perusahaan: string | null;
  posisi: string | null;
  nama_universitas: string | null;
  jurusan_kuliah: string | null;
  semester: number | null;
  gaji_perkiraan: number | null;
  keterangan: string | null;
  dibuat_pada: string;
}

interface StatusTerakhir {
  status: string;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  detail: BekerjaDetail | KuliahDetail | null;
  keterangan: string | null;
}

interface BekerjaDetail {
  nama_perusahaan: string | null;
  posisi: string | null;
  gaji_perkiraan: number | null;
}

interface KuliahDetail {
  nama_universitas: string | null;
  jurusan_kuliah: string | null;
  semester: number | null;
}

// Enum untuk status pekerjaan
const statusPekerjaanEnum = z.enum(['SEKOLAH', 'KULIAH', 'BEKERJA', 'MENGANGGUR', 'MAGANG']);

// Schema validasi untuk create
const createRiwayatStatusSchema = z.object({
  pengguna_id: z.string().uuid('ID pengguna tidak valid'),
  status_lama: statusPekerjaanEnum.nullable().optional(),
  status_baru: statusPekerjaanEnum,
  keterangan: z.string().optional().nullable(),
  tanggal_mulai: z.string().date().optional(),
  tanggal_selesai: z.string().date().optional().nullable(),
  
  // Untuk yang bekerja
  nama_perusahaan: z.string().optional().nullable(),
  posisi: z.string().optional().nullable(),
  tanggal_mulai_kerja: z.string().date().optional().nullable(),
  gaji_perkiraan: z.number().int().positive('Gaji harus positif').optional().nullable(),
  
  // Untuk yang kuliah
  nama_universitas: z.string().optional().nullable(),
  jurusan_kuliah: z.string().optional().nullable(),
  semester: z.number().int().min(1).max(14).optional().nullable(),
}).refine((data) => {
  if (data.status_baru === 'BEKERJA') {
    return data.nama_perusahaan && data.posisi;
  }
  return true;
}, {
  message: 'Untuk status bekerja, nama perusahaan dan posisi harus diisi',
  path: ['nama_perusahaan'],
}).refine((data) => {
  if (data.status_baru === 'KULIAH') {
    return data.nama_universitas && data.jurusan_kuliah && data.semester;
  }
  return true;
}, {
  message: 'Untuk status kuliah, nama universitas, jurusan, dan semester harus diisi',
  path: ['nama_universitas'],
}).refine((data) => {
  if (data.tanggal_selesai && data.tanggal_mulai) {
    return new Date(data.tanggal_selesai) >= new Date(data.tanggal_mulai);
  }
  return true;
}, {
  message: 'Tanggal selesai harus setelah atau sama dengan tanggal mulai',
  path: ['tanggal_selesai'],
});

// Schema validasi untuk update
const updateRiwayatStatusSchema = z.object({
  keterangan: z.string().optional().nullable(),
  nama_perusahaan: z.string().optional().nullable(),
  posisi: z.string().optional().nullable(),
  tanggal_mulai_kerja: z.string().date().optional().nullable(),
  gaji_perkiraan: z.number().int().positive().optional().nullable(),
  nama_universitas: z.string().optional().nullable(),
  jurusan_kuliah: z.string().optional().nullable(),
  semester: z.number().int().min(1).max(14).optional().nullable(),
  tanggal_mulai: z.string().date().optional(),
  tanggal_selesai: z.string().date().optional().nullable(),
}).refine((data) => {
  if (data.tanggal_selesai && data.tanggal_mulai) {
    return new Date(data.tanggal_selesai) >= new Date(data.tanggal_mulai);
  }
  return true;
}, {
  message: 'Tanggal selesai harus setelah atau sama dengan tanggal mulai',
  path: ['tanggal_selesai'],
});

// Helper untuk format response
function formatResponse(data: Record<string, unknown>): RiwayatStatusDetail {
  return {
    id: data.id as string,
    pengguna_id: data.pengguna_id as string,
    status_lama: (data.status_lama as string | null) || null,
    status_baru: data.status_baru as string,
    keterangan: (data.keterangan as string | null) || null,
    nama_perusahaan: (data.nama_perusahaan as string | null) || null,
    posisi: (data.posisi as string | null) || null,
    tanggal_mulai_kerja: (data.tanggal_mulai_kerja as string | null) || null,
    gaji_perkiraan: (data.gaji_perkiraan as number | null) || null,
    nama_universitas: (data.nama_universitas as string | null) || null,
    jurusan_kuliah: (data.jurusan_kuliah as string | null) || null,
    semester: (data.semester as number | null) || null,
    tanggal_mulai: data.tanggal_mulai as string,
    tanggal_selesai: (data.tanggal_selesai as string | null) || null,
    dibuat_pada: data.dibuat_pada as string,
  };
}

// GET: Ambil riwayat status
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
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status');

    const supabase = await createClient();

    // Query untuk mendapatkan pengguna dengan status terbaru
    let query = supabase
      .from('pengguna')
      .select(`
        id,
        nisn,
        nama,
        email,
        peran,
        telepon,
        angkatan,
        jurusan,
        is_active,
        status_saat_ini,
        riwayat_status (
          id,
          status_baru,
          status_lama,
          tanggal_mulai,
          tanggal_selesai,
          nama_perusahaan,
          posisi,
          nama_universitas,
          jurusan_kuliah,
          semester,
          gaji_perkiraan,
          keterangan
        )
      `)
      .order('nama', { ascending: true });

    // Filter search
    if (search) {
      query = query.or(`nama.ilike.%${search}%,nisn.ilike.%${search}%,email.ilike.%${search}%`);
    }

    // Filter by role (hanya siswa dan alumni)
    query = query.in('peran', ['siswa', 'alumni']);

    // Filter by status
    if (status) {
      query = query.eq('status_saat_ini', status);
    }

    // Pagination
    const offset = (page - 1) * limit;
    
    // Build count query with same filters
    let countQuery = supabase
      .from('pengguna')
      .select('id', { count: 'exact', head: true });

    if (search) {
      countQuery = countQuery.or(`nama.ilike.%${search}%,nisn.ilike.%${search}%,email.ilike.%${search}%`);
    }
    countQuery = countQuery.in('peran', ['siswa', 'alumni']);
    if (status) {
      countQuery = countQuery.eq('status_saat_ini', status);
    }

    const { count } = await countQuery;

    // Get paginated data with the query
    const { data: penggunaList, error } = await query.range(offset, offset + limit - 1);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Format response: ambil status terbaru untuk setiap pengguna
    const formattedData = (penggunaList as Pengguna[]).map((pengguna) => {
      const riwayat = pengguna.riwayat_status || [];
      // Ambil status terbaru (yang belum selesai atau tanggal mulai terbaru)
      const statusTerbaru = riwayat
        .filter((r) => !r.tanggal_selesai)
        .sort((a, b) => 
          new Date(b.tanggal_mulai).getTime() - new Date(a.tanggal_mulai).getTime()
        )[0] || riwayat[riwayat.length - 1];

      const statusDetail: StatusTerakhir | null = statusTerbaru ? {
        status: statusTerbaru.status_baru,
        tanggal_mulai: statusTerbaru.tanggal_mulai,
        tanggal_selesai: statusTerbaru.tanggal_selesai,
        detail: statusTerbaru.status_baru === 'BEKERJA' ? {
          nama_perusahaan: statusTerbaru.nama_perusahaan,
          posisi: statusTerbaru.posisi,
          gaji_perkiraan: statusTerbaru.gaji_perkiraan
        } : statusTerbaru.status_baru === 'KULIAH' ? {
          nama_universitas: statusTerbaru.nama_universitas,
          jurusan_kuliah: statusTerbaru.jurusan_kuliah,
          semester: statusTerbaru.semester
        } : null,
        keterangan: statusTerbaru.keterangan
      } : null;

      return {
        id: pengguna.id,
        nisn: pengguna.nisn,
        nama: pengguna.nama,
        email: pengguna.email,
        peran: pengguna.peran,
        telepon: pengguna.telepon,
        angkatan: pengguna.angkatan,
        jurusan: pengguna.jurusan,
        is_active: pengguna.is_active,
        status_saat_ini: pengguna.status_saat_ini,
        status_terbaru: statusDetail
      };
    });

    return NextResponse.json({
      success: true,
      data: formattedData,
      pagination: {
        total: count || 0,
        page,
        limit,
        totalPages: Math.ceil((count || 0) / limit),
      },
    });

  } catch (error) {
    console.error('Error GET pengguna with status:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
// POST: Buat riwayat status baru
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

    const body = await request.json();
    
    // Validasi input
    const validation = createRiwayatStatusSchema.safeParse(body);
    if (!validation.success) {
      // Handle ZodError properly
      const zodError = validation.error;
      const details = zodError.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message
      }));
      
      return NextResponse.json(
        { 
          error: 'Data tidak valid', 
          details: details
        },
        { status: 400 }
      );
    }

    // Check authorization
    if (session.peran !== 'admin' && session.pengguna_id !== validation.data.pengguna_id) {
      return NextResponse.json({ error: 'Tidak memiliki akses' }, { status: 403 });
    }

    const supabase = await createClient();

    // Optional: End current status before creating new one
    const { data: currentStatus } = await supabase
      .from('riwayat_status')
      .select('id')
      .eq('pengguna_id', validation.data.pengguna_id)
      .is('tanggal_selesai', null)
      .single();

    if (currentStatus) {
      await supabase
        .from('riwayat_status')
        .update({ tanggal_selesai: new Date().toISOString().split('T')[0] })
        .eq('id', currentStatus.id);
    }

    // Create new riwayat
    const insertData = {
      ...validation.data,
      tanggal_mulai: validation.data.tanggal_mulai || new Date().toISOString().split('T')[0],
    };

    const { data: riwayat, error } = await supabase
      .from('riwayat_status')
      .insert(insertData)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data: formatResponse(riwayat),
      message: 'Riwayat status berhasil dibuat',
    }, { status: 201 });

  } catch (error) {
    console.error('Error POST riwayat status:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// PUT: Update riwayat status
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
    const validation = updateRiwayatStatusSchema.safeParse(body);
    if (!validation.success) {
      // Handle ZodError properly
      const zodError = validation.error;
      const details = zodError.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message
      }));
      
      return NextResponse.json(
        { 
          error: 'Data tidak valid', 
          details: details
        },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Check if record exists and get pengguna_id for authorization
    const { data: existingRiwayat, error: findError } = await supabase
      .from('riwayat_status')
      .select('pengguna_id')
      .eq('id', id)
      .single();

    if (findError || !existingRiwayat) {
      return NextResponse.json({ error: 'Riwayat tidak ditemukan' }, { status: 404 });
    }

    // Check authorization
    if (session.peran !== 'admin' && session.pengguna_id !== existingRiwayat.pengguna_id) {
      return NextResponse.json({ error: 'Tidak memiliki akses' }, { status: 403 });
    }

    // Update data
    const updateData = { ...validation.data };
    
    const { data: riwayat, error } = await supabase
      .from('riwayat_status')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data: formatResponse(riwayat),
      message: 'Riwayat status berhasil diupdate',
    });

  } catch (error) {
    console.error('Error PUT riwayat status:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// DELETE: Hapus riwayat status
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
    const { data: existingRiwayat, error: findError } = await supabase
      .from('riwayat_status')
      .select('pengguna_id')
      .eq('id', id)
      .single();

    if (findError || !existingRiwayat) {
      return NextResponse.json({ error: 'Riwayat tidak ditemukan' }, { status: 404 });
    }

    // Hanya admin yang bisa menghapus
    if (session.peran !== 'admin') {
      return NextResponse.json({ error: 'Hanya admin yang bisa menghapus data' }, { status: 403 });
    }

    const { error } = await supabase
      .from('riwayat_status')
      .delete()
      .eq('id', id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Riwayat status berhasil dihapus',
    });

  } catch (error) {
    console.error('Error DELETE riwayat status:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}