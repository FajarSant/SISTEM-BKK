// src/app/api/lowongan/terbaru/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { verifySessionToken } from '@/lib/session';

export async function GET(request: NextRequest) {
  try {
    // Verifikasi session (opsional, bisa diakses semua user)
    const sessionToken = request.cookies.get('bkk_session')?.value;
    let userId = null;
    
    if (sessionToken) {
      const session = verifySessionToken(sessionToken);
      userId = session?.pengguna_id;
    }

    const supabase = await createClient();
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '4');
    const page = parseInt(searchParams.get('page') || '1');
    const offset = (page - 1) * limit;

    // Query untuk mengambil lowongan terbaru
    let query = supabase
      .from('lowongan')
      .select(`
        id,
        judul,
        deskripsi,
        lokasi,
        tipe_pekerjaan,
        gaji_minimal,
        gaji_maksimal,
        dibuat_pada,
        tanggal_berakhir,
        is_active,
        perusahaan_id,
        perusahaan:perusahaan_id (
          id,
          nama,
          logo,
          alamat
        )
      `, { count: 'exact' })
      .eq('is_active', true)
      .gte('tanggal_berakhir', new Date().toISOString().split('T')[0])
      .order('dibuat_pada', { ascending: false });

    // Tambahkan pagination
    const { data, error, count } = await query.range(offset, offset + limit - 1);

    if (error) {
      console.error('Error fetching lowongan terbaru:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    // Format response
    const formattedData = data?.map(item => ({
      id: item.id,
      judul: item.judul,
      lokasi: item.lokasi,
      tipe_pekerjaan: item.tipe_pekerjaan,
      gaji_minimal: item.gaji_minimal,
      gaji_maksimal: item.gaji_maksimal,
      dibuat_pada: item.dibuat_pada,
      perusahaan: item.perusahaan,
    })) || [];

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
    console.error('Error in lowongan terbaru API:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}