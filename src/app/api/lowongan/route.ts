// src/app/api/lowongan/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { verifyToken } from '@/lib/auth/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const tipe = searchParams.get('tipe');
    const lokasi = searchParams.get('lokasi');
    const keyword = searchParams.get('keyword');
    const isActive = searchParams.get('is_active') !== 'false';
    
    const offset = (page - 1) * limit;
    
    // Build query
    let query = supabase
      .from('lowongan')
      .select(`
        *,
        perusahaan:perusahaan_id (
          id,
          nama,
          logo,
          alamat,
          email,
          telepon
        )
      `, { count: 'exact' });
    
    // Apply filters
    if (tipe) {
      query = query.eq('tipe_pekerjaan', tipe);
    }
    
    if (lokasi) {
      query = query.ilike('lokasi', `%${lokasi}%`);
    }
    
    if (keyword) {
      query = query.or(`judul.ilike.%${keyword}%,deskripsi.ilike.%${keyword}%`);
    }
    
    if (isActive) {
      query = query.eq('is_active', true);
      // Filter tanggal berakhir
      query = query.or(`tanggal_berakhir.is.null,tanggal_berakhir.gte.${new Date().toISOString()}`);
    }
    
    // Get total count
    const { count, error: countError } = await query;
    
    if (countError) {
      console.error('Count error:', countError);
      return NextResponse.json(
        { success: false, message: 'Gagal menghitung data lowongan' },
        { status: 500 }
      );
    }
    
    // Get paginated data
    const { data: lowongan, error } = await query
      .order('dibuat_pada', { ascending: false })
      .range(offset, offset + limit - 1);
    
    if (error) {
      console.error('Fetch error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengambil data lowongan' },
        { status: 500 }
      );
    }
    
    // Get jumlah pelamar for each lowongan
    const lowonganWithCount = await Promise.all(
      (lowongan || []).map(async (item) => {
        const { count: pelamarCount } = await supabase
          .from('lamaran')
          .select('*', { count: 'exact', head: true })
          .eq('lowongan_id', item.id);
        
        return {
          ...item,
          jumlah_pelamar: pelamarCount || 0
        };
      })
    );
    
    return NextResponse.json({
      success: true,
      data: lowonganWithCount,
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit)
      }
    });
    
  } catch (error) {
    console.error('Lowongan API error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// POST - Create new lowongan (Admin/Perusahaan)
export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const payload = await verifyToken(token);
    if (!payload || (payload.peran !== 'admin' && payload.peran !== 'perusahaan')) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Only admin or company can post jobs' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['perusahaan_id', 'judul', 'deskripsi', 'tipe_pekerjaan'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, message: `Field ${field} wajib diisi` },
          { status: 400 }
        );
      }
    }
    
    // Validate tipe_pekerjaan
    const validTipe = ['FULLTIME', 'PARTTIME', 'MAGANG', 'FREELANCE', 'KONTRAK'];
    if (!validTipe.includes(body.tipe_pekerjaan)) {
      return NextResponse.json(
        { success: false, message: 'Tipe pekerjaan tidak valid' },
        { status: 400 }
      );
    }
    
    // Check if perusahaan exists
    const { data: perusahaan, error: perusahaanError } = await supabase
      .from('perusahaan')
      .select('id')
      .eq('id', body.perusahaan_id)
      .single();
    
    if (perusahaanError || !perusahaan) {
      return NextResponse.json(
        { success: false, message: 'Perusahaan tidak ditemukan' },
        { status: 404 }
      );
    }
    
    // Create lowongan
    const { data: lowongan, error } = await supabase
      .from('lowongan')
      .insert({
        perusahaan_id: body.perusahaan_id,
        judul: body.judul,
        deskripsi: body.deskripsi,
        persyaratan: body.persyaratan || null,
        lokasi: body.lokasi || null,
        gaji_minimal: body.gaji_minimal || null,
        gaji_maksimal: body.gaji_maksimal || null,
        tipe_pekerjaan: body.tipe_pekerjaan,
        tanggal_berakhir: body.tanggal_berakhir || null,
        is_active: true
      })
      .select()
      .single();
    
    if (error) {
      console.error('Create lowongan error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal membuat lowongan' },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: lowongan,
      message: 'Lowongan berhasil dibuat'
    });
    
  } catch (error) {
    console.error('Create lowongan error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}