// app/api/perusahaan/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/session-actions';

// ==================== TYPES ====================
interface PerusahaanDB {
  id: string;
  nama: string;
  logo: string | null;
  alamat: string;
  email: string;
  telepon: string | null;
  website: string | null;
  deskripsi: string | null;
  dibuat_pada: string;
  diperbarui_pada: string;
  lowongan?: LowonganDB[];
}

interface LowonganDB {
  id: string;
  judul: string;
  deskripsi: string | null;
  persyaratan: string | null;
  lokasi: string | null;
  gaji_minimal: number | null;
  gaji_maksimal: number | null;
  tipe_pekerjaan: string;
  tanggal_berakhir: string | null;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
}

interface LowonganResponse {
  id: string;
  judul: string;
  deskripsi_singkat: string;
  lokasi: string | null;
  gaji_minimal: number | null;
  gaji_maksimal: number | null;
  tipe_pekerjaan: string;
  tanggal_berakhir: string | null;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
}

interface PerusahaanResponse {
  id: string;
  nama: string;
  logo: string | null;
  alamat: string;
  email: string;
  telepon: string | null;
  website: string | null;
  deskripsi: string | null;
  dibuat_pada: string;
  diperbarui_pada: string;
  statistik: {
    total_lowongan: number;
    lowongan_aktif: number;
    lowongan_expired: number;
  };
  lowongan: LowonganResponse[];
}

interface UpdatePerusahaanBody {
  nama?: string;
  logo?: string | null;
  alamat?: string;
  email?: string;
  telepon?: string | null;
  website?: string | null;
  deskripsi?: string | null;
}

// Helper validasi UUID
function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

// Helper validasi email
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Helper format deskripsi singkat
function formatDeskripsiSingkat(deskripsi: string | null, maxLength: number = 150): string {
  if (!deskripsi) return '';
  return deskripsi.substring(0, maxLength) + (deskripsi.length > maxLength ? '...' : '');
}

// Helper cek expired lowongan
function isLowonganExpired(tanggalBerakhir: string | null): boolean {
  if (!tanggalBerakhir) return false;
  return new Date(tanggalBerakhir) < new Date();
}

// ============================================
// GET - Ambil detail perusahaan berdasarkan ID
// ============================================
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const startTime = Date.now();
  
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID perusahaan diperlukan' },
        { status: 400 }
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: 'Format ID perusahaan tidak valid' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data: perusahaan, error } = await supabase
      .from('perusahaan')
      .select(`
        id,
        nama,
        logo,
        alamat,
        email,
        telepon,
        website,
        deskripsi,
        dibuat_pada,
        diperbarui_pada,
        lowongan:lowongan!perusahaan_id (
          id,
          judul,
          deskripsi,
          persyaratan,
          lokasi,
          gaji_minimal,
          gaji_maksimal,
          tipe_pekerjaan,
          tanggal_berakhir,
          is_active,
          dibuat_pada,
          diperbarui_pada
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { success: false, message: 'Perusahaan tidak ditemukan' },
          { status: 404 }
        );
      }
      console.error('[API] Fetch company detail error:', error);
      return NextResponse.json(
        { 
          success: false, 
          message: 'Gagal mengambil data perusahaan', 
          error: error.message 
        },
        { status: 500 }
      );
    }

    const perusahaanData = perusahaan as PerusahaanDB;
    const lowonganList = perusahaanData.lowongan || [];
    
    // Hitung statistik lowongan
    const activeLowongan = lowonganList.filter((l: LowonganDB) => l.is_active === true);
    const expiredLowongan = lowonganList.filter((l: LowonganDB) => isLowonganExpired(l.tanggal_berakhir));

    // Format response
    const response: PerusahaanResponse = {
      id: perusahaanData.id,
      nama: perusahaanData.nama,
      logo: perusahaanData.logo,
      alamat: perusahaanData.alamat,
      email: perusahaanData.email,
      telepon: perusahaanData.telepon,
      website: perusahaanData.website,
      deskripsi: perusahaanData.deskripsi,
      dibuat_pada: perusahaanData.dibuat_pada,
      diperbarui_pada: perusahaanData.diperbarui_pada,
      statistik: {
        total_lowongan: lowonganList.length,
        lowongan_aktif: activeLowongan.length,
        lowongan_expired: expiredLowongan.length,
      },
      lowongan: lowonganList.map((l: LowonganDB): LowonganResponse => ({
        id: l.id,
        judul: l.judul,
        deskripsi_singkat: formatDeskripsiSingkat(l.deskripsi),
        lokasi: l.lokasi,
        gaji_minimal: l.gaji_minimal,
        gaji_maksimal: l.gaji_maksimal,
        tipe_pekerjaan: l.tipe_pekerjaan,
        tanggal_berakhir: l.tanggal_berakhir,
        is_active: l.is_active,
        dibuat_pada: l.dibuat_pada,
        diperbarui_pada: l.diperbarui_pada,
      })),
    };

    const executionTime = Date.now() - startTime;
    console.log(`[API] GET /api/perusahaan/${id} completed in ${executionTime}ms`);

    return NextResponse.json({
      success: true,
      message: 'Berhasil mengambil data perusahaan',
      data: response,
    });

  } catch (error) {
    console.error('[API] Unexpected error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Terjadi kesalahan pada server', 
        error: String(error) 
      },
      { status: 500 }
    );
  }
}

// ============================================
// PUT - Update perusahaan berdasarkan ID
// ============================================
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Silakan login terlebih dahulu' },
        { status: 401 }
      );
    }
    
    if (session.peran !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat mengupdate perusahaan' },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID perusahaan diperlukan' },
        { status: 400 }
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: 'Format ID perusahaan tidak valid' },
        { status: 400 }
      );
    }

    const body: UpdatePerusahaanBody = await req.json();
    const supabase = await createClient();

    // Cek apakah perusahaan ada dan ambil data existing
    const { data: existing, error: checkError } = await supabase
      .from('perusahaan')
      .select('id, email')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Perusahaan tidak ditemukan' },
        { status: 404 }
      );
    }

    const existingData = existing as { id: string; email: string };

    // Validasi email jika diubah
    if (body.email && body.email !== existingData.email) {
      if (!isValidEmail(body.email)) {
        return NextResponse.json(
          { success: false, message: 'Format email tidak valid' },
          { status: 400 }
        );
      }

      const { data: duplicateEmail } = await supabase
        .from('perusahaan')
        .select('id')
        .eq('email', body.email)
        .neq('id', id)
        .maybeSingle();

      if (duplicateEmail) {
        return NextResponse.json(
          { success: false, message: 'Email sudah digunakan oleh perusahaan lain' },
          { status: 400 }
        );
      }
    }

    // Update perusahaan
    const { data, error } = await supabase
      .from('perusahaan')
      .update({
        nama: body.nama,
        logo: body.logo,
        alamat: body.alamat,
        email: body.email,
        telepon: body.telepon,
        website: body.website,
        deskripsi: body.deskripsi,
        diperbarui_pada: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('[API] Update error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengupdate perusahaan', error: error.message },
        { status: 500 }
      );
    }

    const updatedData = data as PerusahaanDB;

    return NextResponse.json({
      success: true,
      message: 'Perusahaan berhasil diupdate',
      data: {
        id: updatedData.id,
        nama: updatedData.nama,
        logo: updatedData.logo,
        alamat: updatedData.alamat,
        email: updatedData.email,
        telepon: updatedData.telepon,
        website: updatedData.website,
        deskripsi: updatedData.deskripsi,
        dibuat_pada: updatedData.dibuat_pada,
        diperbarui_pada: updatedData.diperbarui_pada
      }
    });

  } catch (error) {
    console.error('[API] PUT error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server', error: String(error) },
      { status: 500 }
    );
  }
}

// ============================================
// DELETE - Hapus perusahaan berdasarkan ID
// ============================================
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Silakan login terlebih dahulu' },
        { status: 401 }
      );
    }
    
    if (session.peran !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat menghapus perusahaan' },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID perusahaan diperlukan' },
        { status: 400 }
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: 'Format ID perusahaan tidak valid' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cek apakah perusahaan ada
    const { data: existing, error: checkError } = await supabase
      .from('perusahaan')
      .select('id, nama')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Perusahaan tidak ditemukan' },
        { status: 404 }
      );
    }

    const existingData = existing as { id: string; nama: string };

    // Cek apakah perusahaan memiliki lowongan
    const { count: lowonganCount, error: countError } = await supabase
      .from('lowongan')
      .select('id', { count: 'exact', head: true })
      .eq('perusahaan_id', id);

    if (countError) {
      console.error('[API] Check lowongan error:', countError);
    }

    if (lowonganCount && lowonganCount > 0) {
      return NextResponse.json(
        { 
          success: false, 
          message: `Tidak dapat menghapus perusahaan karena masih memiliki ${lowonganCount} lowongan. Hapus lowongan terlebih dahulu.` 
        },
        { status: 400 }
      );
    }

    // Delete perusahaan
    const { error } = await supabase
      .from('perusahaan')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('[API] Delete error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal menghapus perusahaan', error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Perusahaan "${existingData.nama}" berhasil dihapus`
    });

  } catch (error) {
    console.error('[API] DELETE error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server', error: String(error) },
      { status: 500 }
    );
  }
}

// ============================================
// PATCH - Partial update perusahaan
// ============================================
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Silakan login terlebih dahulu' },
        { status: 401 }
      );
    }
    
    if (session.peran !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat mengupdate perusahaan' },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!id || !isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: 'ID perusahaan tidak valid' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cek apakah perusahaan ada
    const { data: existing, error: checkError } = await supabase
      .from('perusahaan')
      .select('id')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Perusahaan tidak ditemukan' },
        { status: 404 }
      );
    }

    const body: UpdatePerusahaanBody = await req.json();
    
    // Validasi email jika diupdate
    if (body.email) {
      if (!isValidEmail(body.email)) {
        return NextResponse.json(
          { success: false, message: 'Format email tidak valid' },
          { status: 400 }
        );
      }

      const { data: duplicateEmail } = await supabase
        .from('perusahaan')
        .select('id')
        .eq('email', body.email)
        .neq('id', id)
        .maybeSingle();

      if (duplicateEmail) {
        return NextResponse.json(
          { success: false, message: 'Email sudah digunakan oleh perusahaan lain' },
          { status: 400 }
        );
      }
    }

    // Partial update
    const { data, error } = await supabase
      .from('perusahaan')
      .update({
        ...body,
        diperbarui_pada: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('[API] Patch error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengupdate perusahaan', error: error.message },
        { status: 500 }
      );
    }

    const updatedData = data as PerusahaanDB;

    return NextResponse.json({
      success: true,
      message: 'Perusahaan berhasil diupdate',
      data: {
        id: updatedData.id,
        nama: updatedData.nama,
        logo: updatedData.logo,
        alamat: updatedData.alamat,
        email: updatedData.email,
        telepon: updatedData.telepon,
        website: updatedData.website,
        deskripsi: updatedData.deskripsi,
        dibuat_pada: updatedData.dibuat_pada,
        diperbarui_pada: updatedData.diperbarui_pada
      }
    });

  } catch (error) {
    console.error('[API] PATCH error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server', error: String(error) },
      { status: 500 }
    );
  }
}