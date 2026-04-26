// src/app/api/lamaran/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { verifyToken } from '@/lib/auth/utils';

// GET - Get user's applications
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, message: 'Invalid token' },
        { status: 401 }
      );
    }
    
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    
    let query = supabase
      .from('lamaran')
      .select(`
        *,
        lowongan:lowongan_id (
          id,
          judul,
          tipe_pekerjaan,
          lokasi,
          perusahaan:perusahaan_id (
            id,
            nama,
            logo
          )
        )
      `)
      .eq('pengguna_id', payload.userId);
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { data: lamaran, error } = await query
      .order('tanggal_lamar', { ascending: false });
    
    if (error) {
      console.error('Fetch applications error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengambil data lamaran' },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: lamaran
    });
    
  } catch (error) {
    console.error('Lamaran API error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// POST - Create new application
export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const payload = await verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, message: 'Invalid token' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    
    if (!body.lowongan_id) {
      return NextResponse.json(
        { success: false, message: 'Lowongan ID wajib diisi' },
        { status: 400 }
      );
    }
    
    // Check if already applied
    const { data: existingLamaran } = await supabase
      .from('lamaran')
      .select('id')
      .eq('pengguna_id', payload.userId)
      .eq('lowongan_id', body.lowongan_id)
      .single();
    
    if (existingLamaran) {
      return NextResponse.json(
        { success: false, message: 'Anda sudah melamar untuk lowongan ini' },
        { status: 400 }
      );
    }
    
    // Check if lowongan exists and is active
    const { data: lowongan, error: lowonganError } = await supabase
      .from('lowongan')
      .select('id, is_active, tanggal_berakhir')
      .eq('id', body.lowongan_id)
      .single();
    
    if (lowonganError || !lowongan) {
      return NextResponse.json(
        { success: false, message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }
    
    if (!lowongan.is_active) {
      return NextResponse.json(
        { success: false, message: 'Lowongan sudah tidak aktif' },
        { status: 400 }
      );
    }
    
    if (lowongan.tanggal_berakhir && new Date(lowongan.tanggal_berakhir) < new Date()) {
      return NextResponse.json(
        { success: false, message: 'Lowongan sudah melewati batas akhir pendaftaran' },
        { status: 400 }
      );
    }
    
    // Create application
    const { data: lamaran, error } = await supabase
      .from('lamaran')
      .insert({
        pengguna_id: payload.userId,
        lowongan_id: body.lowongan_id,
        resume_url: body.resume_url || null,
        catatan: body.catatan || null,
        status: 'DIPROSES'
      })
      .select()
      .single();
    
    if (error) {
      console.error('Create application error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengirim lamaran' },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: lamaran,
      message: 'Lamaran berhasil dikirim'
    });
    
  } catch (error) {
    console.error('Create lamaran error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}