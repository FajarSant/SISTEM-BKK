// app/api/lamaran/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/session-actions';
import { verifySessionToken } from '@/lib/session';

// GET - Ambil semua lamaran user yang login
export async function GET(request: NextRequest) {
  try {
    // Ambil session dari cookie
    const session = await getSession();
    let userId = session?.pengguna_id;
    
    // Fallback ke Authorization header jika tidak ada session
    if (!userId) {
      const authHeader = request.headers.get('Authorization');
      const token = authHeader?.split(' ')[1];
      if (token) {
        const payload = verifySessionToken(token);
        userId = payload?.pengguna_id;
      }
    }
    
    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Silakan login terlebih dahulu' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const lowonganId = searchParams.get('lowongan_id');
    
    const supabase = await createClient();
    
    let query = supabase
      .from('lamaran')
      .select(`
        id,
        pengguna_id,
        lowongan_id,
        status,
        tanggal_lamar,
        diperbarui_pada,
        lowongan:lowongan_id (
          id,
          judul,
          deskripsi,
          tipe_pekerjaan,
          lokasi,
          gaji_minimal,
          gaji_maksimal,
          tanggal_berakhir,
          is_active,
          perusahaan:perusahaan_id (
            id,
            nama,
            logo,
            alamat,
            email,
            telepon
          )
        )
      `)
      .eq('pengguna_id', userId);
    
    if (status) {
      query = query.eq('status', status);
    }
    
    if (lowonganId) {
      query = query.eq('lowongan_id', lowonganId);
    }
    
    const { data: lamaran, error } = await query
      .order('tanggal_lamar', { ascending: false });
    
    if (error) {
      console.error('Fetch applications error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengambil data lamaran', error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: lamaran,
      total: lamaran?.length || 0
    });
    
  } catch (error) {
    console.error('Lamaran API error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// POST - Buat lamaran baru
export async function POST(request: NextRequest) {
  try {
    // Ambil session dari cookie
    const session = await getSession();
    let userId = session?.pengguna_id;
    let userRole = session?.peran;
    
    if (!userId) {
      const authHeader = request.headers.get('Authorization');
      const token = authHeader?.split(' ')[1];
      if (token) {
        const payload = verifySessionToken(token);
        userId = payload?.pengguna_id;
        userRole = payload?.peran;
      }
    }
    
    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Silakan login terlebih dahulu' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    
    // Validasi required field
    if (!body.lowongan_id) {
      return NextResponse.json(
        { success: false, message: 'Lowongan ID wajib diisi' },
        { status: 400 }
      );
    }
    
    const supabase = await createClient();
    
    // Cek apakah sudah pernah melamar (unique constraint)
    const { data: existingLamaran } = await supabase
      .from('lamaran')
      .select('id, status')
      .eq('pengguna_id', userId)
      .eq('lowongan_id', body.lowongan_id)
      .maybeSingle();
    
    if (existingLamaran) {
      let message = 'Anda sudah melamar untuk lowongan ini';
      if (existingLamaran.status === 'DITERIMA') {
        message = 'Selamat! Anda sudah diterima untuk lowongan ini';
      } else if (existingLamaran.status === 'DITOLAK') {
        message = 'Lamaran Anda untuk lowongan ini telah ditolak';
      }
      return NextResponse.json(
        { success: false, message },
        { status: 400 }
      );
    }
    
    // Cek apakah lowongan masih aktif
    const { data: lowongan, error: lowonganError } = await supabase
      .from('lowongan')
      .select('id, judul, is_active, tanggal_berakhir')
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
    
    // Insert lamaran
    const { data: lamaran, error } = await supabase
      .from('lamaran')
      .insert({
        pengguna_id: userId,
        lowongan_id: body.lowongan_id,
        status: 'DIPROSES'
      })
      .select()
      .single();
    
    if (error) {
      console.error('Create application error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengirim lamaran', error: error.message },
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

// PUT - Update status lamaran (Admin only)
export async function PUT(request: NextRequest) {
  try {
    const session = await getSession();
    let userId = session?.pengguna_id;
    let userRole = session?.peran;
    
    if (!userId) {
      const authHeader = request.headers.get('Authorization');
      const token = authHeader?.split(' ')[1];
      if (token) {
        const payload = verifySessionToken(token);
        userId = payload?.pengguna_id;
        userRole = payload?.peran;
      }
    }
    
    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Hanya admin yang bisa update status
    if (userRole !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat mengupdate status' },
        { status: 403 }
      );
    }
    
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID lamaran wajib diisi' },
        { status: 400 }
      );
    }
    
    const body = await request.json();
    const { status } = body;
    
    // Validasi status
    const validStatus = ['DIPROSES', 'DITERIMA', 'DITOLAK'];
    if (status && !validStatus.includes(status)) {
      return NextResponse.json(
        { success: false, message: 'Status tidak valid. Pilih: DIPROSES, DITERIMA, DITOLAK' },
        { status: 400 }
      );
    }
    
    const supabase = await createClient();
    
    const { data: lamaran, error } = await supabase
      .from('lamaran')
      .update({
        status: status,
        diperbarui_pada: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Update application error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengupdate lamaran', error: error.message },
        { status: 500 }
      );
    }
    
    if (!lamaran) {
      return NextResponse.json(
        { success: false, message: 'Lamaran tidak ditemukan' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: lamaran,
      message: `Status lamaran berhasil diupdate menjadi ${status}`
    });
    
  } catch (error) {
    console.error('Update lamaran error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// DELETE - Batalkan lamaran (hanya untuk status DIPROSES)
export async function DELETE(request: NextRequest) {
  try {
    const session = await getSession();
    let userId = session?.pengguna_id;
    let userRole = session?.peran;
    
    if (!userId) {
      const authHeader = request.headers.get('Authorization');
      const token = authHeader?.split(' ')[1];
      if (token) {
        const payload = verifySessionToken(token);
        userId = payload?.pengguna_id;
        userRole = payload?.peran;
      }
    }
    
    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID lamaran wajib diisi' },
        { status: 400 }
      );
    }
    
    const supabase = await createClient();
    
    // Cek kepemilikan lamaran
    const { data: lamaran, error: checkError } = await supabase
      .from('lamaran')
      .select('id, status, pengguna_id')
      .eq('id', id)
      .single();
    
    if (checkError || !lamaran) {
      return NextResponse.json(
        { success: false, message: 'Lamaran tidak ditemukan' },
        { status: 404 }
      );
    }
    
    // Cek apakah user yang punya atau admin
    const isOwner = lamaran.pengguna_id === userId;
    const isAdmin = userRole === 'ADMIN';
    
    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Anda tidak memiliki akses' },
        { status: 403 }
      );
    }
    
    // Hanya bisa membatalkan jika status masih DIPROSES
    if (lamaran.status !== 'DIPROSES') {
      return NextResponse.json(
        { success: false, message: 'Lamaran tidak dapat dibatalkan karena sudah diproses' },
        { status: 400 }
      );
    }
    
    // Delete lamaran
    const { error } = await supabase
      .from('lamaran')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Delete application error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal membatalkan lamaran', error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Lamaran berhasil dibatalkan'
    });
    
  } catch (error) {
    console.error('Delete lamaran error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}