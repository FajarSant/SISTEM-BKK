// app/api/lowongan/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Tipe data untuk response
interface PerusahaanResponse {
  id: string;
  nama: string;
  logo: string | null;
  alamat: string | null;
  email: string | null;
  telepon: string | null;
  website: string | null;
  deskripsi: string | null;
}

interface LowonganResponse {
  id: string;
  perusahaan_id: string;
  judul: string;
  deskripsi: string;
  persyaratan: string | null;
  lokasi: string | null;
  gaji_minimal: number | null;
  gaji_maksimal: number | null;
  tipe_pekerjaan: string;
  tanggal_berakhir: string | null;
  sisa_hari: number | null;
  is_expired: boolean;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
  perusahaan: PerusahaanResponse | null;
}

// Helper validasi UUID
function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

// Helper hitung sisa hari
function calculateRemainingDays(endDate: string | null): { sisaHari: number | null; isExpired: boolean } {
  if (!endDate) {
    return { sisaHari: null, isExpired: false };
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const end = new Date(endDate);
  end.setHours(0, 0, 0, 0);
  
  const diffTime = end.getTime() - today.getTime();
  const sisaHari = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const isExpired = sisaHari < 0;
  
  return { sisaHari: sisaHari >= 0 ? sisaHari : null, isExpired };
}

// Helper format perusahaan dari data Supabase
function formatPerusahaan(data: unknown): PerusahaanResponse | null {
  if (!data) return null;
  
  // Jika data adalah array, ambil yang pertama
  let perusahaanData = data;
  if (Array.isArray(perusahaanData) && perusahaanData.length > 0) {
    perusahaanData = perusahaanData[0];
  }
  
  if (!perusahaanData || typeof perusahaanData !== 'object') return null;
  
  const perusahaan = perusahaanData as Record<string, unknown>;
  
  return {
    id: String(perusahaan.id || ''),
    nama: String(perusahaan.nama || ''),
    logo: perusahaan.logo ? String(perusahaan.logo) : null,
    alamat: perusahaan.alamat ? String(perusahaan.alamat) : null,
    email: perusahaan.email ? String(perusahaan.email) : null,
    telepon: perusahaan.telepon ? String(perusahaan.telepon) : null,
    website: perusahaan.website ? String(perusahaan.website) : null,
    deskripsi: perusahaan.deskripsi ? String(perusahaan.deskripsi) : null,
  };
}

// Helper format lowongan dari data Supabase
function formatLowongan(data: Record<string, unknown>): LowonganResponse {
  const { sisaHari, isExpired } = calculateRemainingDays(
    data.tanggal_berakhir ? String(data.tanggal_berakhir) : null
  );
  
  // Handle perusahaan dengan lebih baik
  let perusahaanData = null;
  const perusahaan = data.perusahaan;
  
  if (perusahaan) {
    perusahaanData = formatPerusahaan(perusahaan);
  }
  
  return {
    id: String(data.id || ''),
    perusahaan_id: String(data.perusahaan_id || ''),
    judul: String(data.judul || ''),
    deskripsi: String(data.deskripsi || ''),
    persyaratan: data.persyaratan ? String(data.persyaratan) : null,
    lokasi: data.lokasi ? String(data.lokasi) : null,
    gaji_minimal: data.gaji_minimal ? Number(data.gaji_minimal) : null,
    gaji_maksimal: data.gaji_maksimal ? Number(data.gaji_maksimal) : null,
    tipe_pekerjaan: String(data.tipe_pekerjaan || ''),
    tanggal_berakhir: data.tanggal_berakhir ? String(data.tanggal_berakhir) : null,
    sisa_hari: sisaHari,
    is_expired: isExpired,
    is_active: Boolean(data.is_active),
    dibuat_pada: String(data.dibuat_pada || new Date().toISOString()),
    diperbarui_pada: String(data.diperbarui_pada || new Date().toISOString()),
    perusahaan: perusahaanData,
  };
}

// GET - Ambil detail lowongan by ID
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const startTime = Date.now();
  
  try {
    const { id } = await params;

    // Validasi ID
    if (!id || id.trim() === '') {
      return NextResponse.json(
        { 
          success: false, 
          message: 'ID lowongan tidak boleh kosong' 
        },
        { status: 400 }
      );
    }

    // Validasi format UUID
    if (!isValidUUID(id)) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Format ID lowongan tidak valid' 
        },
        { status: 400 }
      );
    }

    console.log(`[API] Fetching lowongan with ID: ${id}`);

    const supabase = await createClient();

    // Query dengan join ke perusahaan - gunakan single() untuk hasil tunggal
    const { data, error } = await supabase
      .from('lowongan')
      .select(`
        id,
        perusahaan_id,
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
        diperbarui_pada,
        perusahaan:perusahaan_id (
          id,
          nama,
          logo,
          alamat,
          email,
          telepon,
          website,
          deskripsi
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      console.error('[API] Supabase error:', error);
      
      // Jika error karena tidak ditemukan
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { success: false, message: 'Lowongan tidak ditemukan' },
          { status: 404 }
        );
      }
      
      return NextResponse.json(
        { 
          success: false, 
          message: 'Gagal mengambil data lowongan',
          error: error.message 
        },
        { status: 500 }
      );
    }

    if (!data) {
      console.log(`[API] Lowongan with ID ${id} not found`);
      return NextResponse.json(
        { 
          success: false, 
          message: 'Lowongan tidak ditemukan' 
        },
        { status: 404 }
      );
    }

    // Log untuk debugging
    console.log('[API] Raw data perusahaan:', data.perusahaan);
    console.log('[API] Isi perusahaan:', JSON.stringify(data.perusahaan, null, 2));

    // Format response dengan tipe yang jelas
    const formattedData = formatLowongan(data as unknown as Record<string, unknown>);

    const executionTime = Date.now() - startTime;
    console.log(`[API] GET /api/lowongan/${id} completed in ${executionTime}ms`);
    console.log('[API] Formatted perusahaan:', formattedData.perusahaan);

    // Return response dengan data perusahaan lengkap
    return NextResponse.json({
      success: true,
      message: 'Berhasil mengambil detail lowongan',
      data: formattedData
    });

  } catch (error) {
    console.error('[API] Unexpected error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Terjadi kesalahan pada server',
        error: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}

// PUT - Update lowongan by ID
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Validasi ID
    if (!id || !isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: 'ID lowongan tidak valid' },
        { status: 400 }
      );
    }

    const body = await req.json();

    // Validasi tipe pekerjaan jika ada
    if (body.tipe_pekerjaan) {
      const validTipe = ['FULLTIME', 'PARTTIME', 'MAGANG', 'FREELANCE', 'KONTRAK'];
      if (!validTipe.includes(body.tipe_pekerjaan.toUpperCase())) {
        return NextResponse.json(
          { success: false, message: 'Tipe pekerjaan tidak valid' },
          { status: 400 }
        );
      }
      body.tipe_pekerjaan = body.tipe_pekerjaan.toUpperCase();
    }

    // Validasi gaji
    if (body.gaji_minimal && body.gaji_maksimal && body.gaji_minimal > body.gaji_maksimal) {
      return NextResponse.json(
        { success: false, message: 'Gaji minimal tidak boleh lebih besar dari gaji maksimal' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cek apakah lowongan ada
    const { data: existing, error: checkError } = await supabase
      .from('lowongan')
      .select('id')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }

    // Update lowongan
    const { data, error } = await supabase
      .from('lowongan')
      .update({
        ...body,
        diperbarui_pada: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('[API] Update error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengupdate lowongan', error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Lowongan berhasil diupdate',
      data: {
        id: data.id,
        judul: data.judul,
        updated_at: data.diperbarui_pada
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

// DELETE - Hapus lowongan by ID
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Validasi ID
    if (!id || !isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: 'ID lowongan tidak valid' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cek apakah lowongan ada
    const { data: existing, error: checkError } = await supabase
      .from('lowongan')
      .select('id, judul')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }

    // Delete lowongan
    const { error } = await supabase
      .from('lowongan')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('[API] Delete error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal menghapus lowongan', error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Lowongan "${existing.judul}" berhasil dihapus`
    });

  } catch (error) {
    console.error('[API] DELETE error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server', error: String(error) },
      { status: 500 }
    );
  }
}

// PATCH - Partial update lowongan
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Validasi ID
    if (!id || !isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: 'ID lowongan tidak valid' },
        { status: 400 }
      );
    }

    const body = await req.json();
    const supabase = await createClient();

    // Cek apakah lowongan ada
    const { data: existing, error: checkError } = await supabase
      .from('lowongan')
      .select('id, is_active, judul')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }

    // Validasi tipe pekerjaan jika diupdate
    if (body.tipe_pekerjaan) {
      const validTipe = ['FULLTIME', 'PARTTIME', 'MAGANG', 'FREELANCE', 'KONTRAK'];
      if (!validTipe.includes(body.tipe_pekerjaan.toUpperCase())) {
        return NextResponse.json(
          { success: false, message: 'Tipe pekerjaan tidak valid' },
          { status: 400 }
        );
      }
      body.tipe_pekerjaan = body.tipe_pekerjaan.toUpperCase();
    }

    // Update lowongan
    const { data, error } = await supabase
      .from('lowongan')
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
        { success: false, message: 'Gagal mengupdate lowongan', error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Lowongan berhasil diupdate',
      data: {
        id: data.id,
        judul: data.judul,
        is_active: data.is_active,
        updated_at: data.diperbarui_pada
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