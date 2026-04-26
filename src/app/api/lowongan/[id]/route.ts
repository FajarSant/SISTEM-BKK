// src/app/api/lowongan/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { verifyToken } from '@/lib/auth/utils';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, message: 'ID tidak valid' },
        { status: 400 }
      );
    }
    
    // Get lowongan with perusahaan data
    const { data: lowongan, error } = await supabase
      .from('lowongan')
      .select(`
        *,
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
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { success: false, message: 'Lowongan tidak ditemukan' },
          { status: 404 }
        );
      }
      console.error('Fetch error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengambil data lowongan' },
        { status: 500 }
      );
    }
    
    // Get jumlah pelamar
    const { count: pelamarCount } = await supabase
      .from('lamaran')
      .select('*', { count: 'exact', head: true })
      .eq('lowongan_id', id);
    
    // Get recent applications (if user is admin or company owner)
    let recentApplications = [];
    const token = request.cookies.get('token')?.value;
    
    if (token) {
      const payload = await verifyToken(token);
      if (payload && (payload.peran === 'admin' || payload.peran === 'perusahaan')) {
        const { data: applications } = await supabase
          .from('lamaran')
          .select(`
            *,
            pengguna:pengguna_id (
              id,
              nama,
              nisn,
              email,
              telepon
            )
          `)
          .eq('lowongan_id', id)
          .order('tanggal_lamar', { ascending: false })
          .limit(5);
        
        recentApplications = applications || [];
      }
    }
    
    return NextResponse.json({
      success: true,
      data: {
        ...lowongan,
        jumlah_pelamar: pelamarCount || 0,
        recent_applications: recentApplications
      }
    });
    
  } catch (error) {
    console.error('Lowongan detail error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// PUT - Update lowongan
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, message: 'ID tidak valid' },
        { status: 400 }
      );
    }
    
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
        { success: false, message: 'Forbidden' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Check if lowongan exists
    const { data: existingLowongan, error: checkError } = await supabase
      .from('lowongan')
      .select('id, perusahaan_id')
      .eq('id', id)
      .single();
    
    if (checkError || !existingLowongan) {
      return NextResponse.json(
        { success: false, message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }
    
    // Check permission (if not admin, ensure they own the company)
    if (payload.peran !== 'admin') {
      const { data: userCompany } = await supabase
        .from('perusahaan')
        .select('id')
        .eq('id', existingLowongan.perusahaan_id)
        .single();
      
      if (!userCompany) {
        return NextResponse.json(
          { success: false, message: 'Forbidden: You don\'t own this job posting' },
          { status: 403 }
        );
      }
    }
    
    // Update lowongan
    const updateData: any = {};
    if (body.judul !== undefined) updateData.judul = body.judul;
    if (body.deskripsi !== undefined) updateData.deskripsi = body.deskripsi;
    if (body.persyaratan !== undefined) updateData.persyaratan = body.persyaratan;
    if (body.lokasi !== undefined) updateData.lokasi = body.lokasi;
    if (body.gaji_minimal !== undefined) updateData.gaji_minimal = body.gaji_minimal;
    if (body.gaji_maksimal !== undefined) updateData.gaji_maksimal = body.gaji_maksimal;
    if (body.tipe_pekerjaan !== undefined) updateData.tipe_pekerjaan = body.tipe_pekerjaan;
    if (body.tanggal_berakhir !== undefined) updateData.tanggal_berakhir = body.tanggal_berakhir;
    if (body.is_active !== undefined) updateData.is_active = body.is_active;
    
    const { data: lowongan, error } = await supabase
      .from('lowongan')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Update error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengupdate lowongan' },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: lowongan,
      message: 'Lowongan berhasil diupdate'
    });
    
  } catch (error) {
    console.error('Update lowongan error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// DELETE - Delete lowongan
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, message: 'ID tidak valid' },
        { status: 400 }
      );
    }
    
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
        { success: false, message: 'Forbidden' },
        { status: 403 }
      );
    }
    
    // Check if lowongan exists
    const { data: existingLowongan, error: checkError } = await supabase
      .from('lowongan')
      .select('id, perusahaan_id')
      .eq('id', id)
      .single();
    
    if (checkError || !existingLowongan) {
      return NextResponse.json(
        { success: false, message: 'Lowongan tidak ditemukan' },
        { status: 404 }
      );
    }
    
    // Check permission
    if (payload.peran !== 'admin') {
      const { data: userCompany } = await supabase
        .from('perusahaan')
        .select('id')
        .eq('id', existingLowongan.perusahaan_id)
        .single();
      
      if (!userCompany) {
        return NextResponse.json(
          { success: false, message: 'Forbidden' },
          { status: 403 }
        );
      }
    }
    
    // Delete lowongan (cascade will delete related lamaran and bookmark)
    const { error } = await supabase
      .from('lowongan')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Delete error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal menghapus lowongan' },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Lowongan berhasil dihapus'
    });
    
  } catch (error) {
    console.error('Delete lowongan error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}