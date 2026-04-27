import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/session-actions';
import { verifySessionToken } from '@/lib/session';

// GET - Ambil semua bookmark user
export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    let userId = session?.pengguna_id;
    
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
    const lowonganId = searchParams.get('lowongan_id');
    
    const supabase = await createServiceClient();
    
    let query = supabase
      .from('bookmark')
      .select(`
        id,
        pengguna_id,
        lowongan_id,
        dibuat_pada,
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
    
    if (lowonganId) {
      query = query.eq('lowongan_id', lowonganId);
    }
    
    const { data: bookmarks, error } = await query
      .order('dibuat_pada', { ascending: false });
    
    if (error) {
      console.error('Fetch bookmarks error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal mengambil data bookmark', error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: bookmarks,
      total: bookmarks?.length || 0
    });
    
  } catch (error) {
    console.error('Bookmark API error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// POST - Tambah atau hapus bookmark (toggle)
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    let userId = session?.pengguna_id;
    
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
    
    const body = await request.json();
    
    if (!body.lowongan_id) {
      return NextResponse.json(
        { success: false, message: 'Lowongan ID wajib diisi' },
        { status: 400 }
      );
    }
    
    const supabase = await createServiceClient();
    
    // Cek apakah sudah bookmark
    const { data: existingBookmark, error: checkError } = await supabase
      .from('bookmark')
      .select('id')
      .eq('pengguna_id', userId)
      .eq('lowongan_id', body.lowongan_id)
      .maybeSingle();
    
    if (checkError) {
      console.error('Check existing error:', checkError);
    }
    
    let result;
    let action;
    
    if (existingBookmark) {
      // Hapus bookmark
      const { error } = await supabase
        .from('bookmark')
        .delete()
        .eq('id', existingBookmark.id);
      
      if (error) {
        console.error('Delete bookmark error:', error);
        return NextResponse.json(
          { success: false, message: 'Gagal menghapus bookmark', error: error.message },
          { status: 500 }
        );
      }
      
      action = 'removed';
      result = { id: existingBookmark.id };
    } else {
      // Tambah bookmark
      const { data: bookmark, error } = await supabase
        .from('bookmark')
        .insert({
          pengguna_id: userId,
          lowongan_id: body.lowongan_id
        })
        .select()
        .single();
      
      if (error) {
        console.error('Create bookmark error:', error);
        return NextResponse.json(
          { success: false, message: 'Gagal menambahkan bookmark', error: error.message },
          { status: 500 }
        );
      }
      
      action = 'added';
      result = bookmark;
    }
    
    return NextResponse.json({
      success: true,
      action,
      data: result,
      message: action === 'added' ? 'Berhasil ditambahkan ke bookmark' : 'Berhasil dihapus dari bookmark'
    });
    
  } catch (error) {
    console.error('Bookmark operation error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}

// DELETE - Hapus bookmark by ID
export async function DELETE(request: NextRequest) {
  try {
    const session = await getSession();
    let userId = session?.pengguna_id;
    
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
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID bookmark wajib diisi' },
        { status: 400 }
      );
    }
    
    const supabase = await createServiceClient();
    
    // Cek kepemilikan bookmark
    const { data: bookmark, error: checkError } = await supabase
      .from('bookmark')
      .select('id, pengguna_id')
      .eq('id', id)
      .single();
    
    if (checkError || !bookmark) {
      return NextResponse.json(
        { success: false, message: 'Bookmark tidak ditemukan' },
        { status: 404 }
      );
    }
    
    // Cek apakah user yang punya
    if (bookmark.pengguna_id !== userId) {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Anda tidak memiliki akses' },
        { status: 403 }
      );
    }
    
    // Delete bookmark
    const { error } = await supabase
      .from('bookmark')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Delete bookmark error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal menghapus bookmark', error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Bookmark berhasil dihapus'
    });
    
  } catch (error) {
    console.error('Delete bookmark error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}