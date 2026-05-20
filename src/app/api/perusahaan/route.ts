// app/api/perusahaan/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/session';

// Helper validasi UUID
function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

// Helper untuk mendapatkan session dari cookie
function getSessionFromRequest(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  
  if (!token) {
    return null;
  }
  
  const session = verifySessionToken(token);
  return session;
}

// ============================================
// GET - Ambil semua perusahaan (Public)
// ============================================
export async function GET(req: NextRequest) {
  const startTime = Date.now();

  try {
    const { searchParams } = new URL(req.url);

    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 50);
    const page = Math.max(parseInt(searchParams.get('page') || '1'), 1);

    const search = searchParams.get('search') || searchParams.get('keyword');
    const email = searchParams.get('email');
    const telepon = searchParams.get('telepon');
    const id = searchParams.get('id');

    const supabase = await createClient();

    // Jika mencari berdasarkan ID
    if (id) {
      if (!isValidUUID(id)) {
        return NextResponse.json(
          { success: false, message: 'Format ID tidak valid' },
          { status: 400 }
        );
      }

      const { data, error } = await supabase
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
          lowongan (
            id,
            judul,
            lokasi,
            tipe_pekerjaan,
            is_active,
            tanggal_berakhir,
            dibuat_pada
          )
        `)
        .eq('id', id)
        .single();

      if (error) {
        return NextResponse.json(
          { success: false, message: 'Perusahaan tidak ditemukan' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Berhasil mengambil detail perusahaan',
        data: {
          ...data,
          total_lowongan: data.lowongan?.length || 0,
        },
      });
    }

    // List perusahaan dengan pagination
    let query = supabase.from('perusahaan').select(`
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
      lowongan (
        id,
        judul,
        lokasi,
        tipe_pekerjaan,
        is_active,
        tanggal_berakhir,
        dibuat_pada
      )
    `, { count: 'exact' });

    // Filter search
    if (search) {
      query = query.or(`
        nama.ilike.%${search}%,
        email.ilike.%${search}%,
        alamat.ilike.%${search}%,
        deskripsi.ilike.%${search}%
      `);
    }

    if (email) {
      query = query.ilike('email', `%${email}%`);
    }

    if (telepon) {
      query = query.ilike('telepon', `%${telepon}%`);
    }

    // Count total
    const { count, error: countError } = await query;

    if (countError) {
      console.error('[API] Count error:', countError);
    }

    // Pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error } = await query
      .range(from, to)
      .order('dibuat_pada', { ascending: false });

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: 'Gagal mengambil data perusahaan',
          error: error.message,
        },
        { status: 500 }
      );
    }

    // Format response
    const items = (data || []).map((item) => ({
      ...item,
      total_lowongan: item.lowongan?.length || 0,
    }));

    const executionTime = Date.now() - startTime;

    return NextResponse.json({
      success: true,
      message: 'Berhasil mengambil data perusahaan',
      data: items,
      pagination: {
        page,
        limit,
        total: count || 0,
        total_pages: Math.ceil((count || 0) / limit),
      },
      execution_time_ms: executionTime,
      filters: {
        search: search || null,
        email: email || null,
        telepon: telepon || null,
      },
    });
  } catch (error) {
    console.error('[API] GET error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Terjadi kesalahan pada server',
        error: String(error),
      },
      { status: 500 }
    );
  }
}

// ============================================
// POST - Buat perusahaan baru (Admin only)
// ============================================
export async function POST(req: NextRequest) {
  try {
    // Ambil token dari cookie
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - No session token' },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);
    
    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Invalid session' },
        { status: 401 }
      );
    }
    
    // Debug: log session untuk melihat role
    console.log('Session user:', { pengguna_id: session.pengguna_id, peran: session.peran });
    
    // Cek apakah user adalah admin (peran bisa 'admin' atau 'ADMIN')
    const isAdmin = session.peran === 'admin' || session.peran === 'ADMIN';
    
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat menambah perusahaan' },
        { status: 403 }
      );
    }

    const body = await req.json();

    // Validasi required fields
    const required = ['nama', 'alamat', 'email'];
    const missing = required.filter(f => !body[f]);
    
    if (missing.length > 0) {
      return NextResponse.json(
        { success: false, message: `Field wajib diisi: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    // Validasi panjang nama
    if (body.nama.length > 100) {
      return NextResponse.json(
        { success: false, message: 'Nama perusahaan maksimal 100 karakter' },
        { status: 400 }
      );
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Format email tidak valid' },
        { status: 400 }
      );
    }

    // Validasi panjang email
    if (body.email.length > 100) {
      return NextResponse.json(
        { success: false, message: 'Email maksimal 100 karakter' },
        { status: 400 }
      );
    }

    // Validasi telepon (optional)
    if (body.telepon && body.telepon.length > 15) {
      return NextResponse.json(
        { success: false, message: 'Nomor telepon maksimal 15 karakter' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cek email duplikat
    const { data: existingEmail } = await supabase
      .from('perusahaan')
      .select('id')
      .eq('email', body.email)
      .maybeSingle();

    if (existingEmail) {
      return NextResponse.json(
        { success: false, message: 'Email sudah terdaftar' },
        { status: 400 }
      );
    }

    // Insert perusahaan
    const { data, error } = await supabase
      .from('perusahaan')
      .insert({
        nama: body.nama,
        logo: body.logo || null,
        alamat: body.alamat,
        email: body.email,
        telepon: body.telepon || null,
        website: body.website || null,
        deskripsi: body.deskripsi || null
      })
      .select()
      .single();

    if (error) {
      console.error('[API] Insert error:', error);
      return NextResponse.json(
        { success: false, message: 'Gagal membuat perusahaan', error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Perusahaan berhasil dibuat',
      data: {
        id: data.id,
        nama: data.nama,
        logo: data.logo,
        alamat: data.alamat,
        email: data.email,
        telepon: data.telepon,
        website: data.website,
        deskripsi: data.deskripsi,
        dibuat_pada: data.dibuat_pada,
        diperbarui_pada: data.diperbarui_pada
      }
    }, { status: 201 });

  } catch (error) {
    console.error('[API] POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server', error: String(error) },
      { status: 500 }
    );
  }
}

// ============================================
// PUT - Update perusahaan (Admin only)
// ============================================
export async function PUT(req: NextRequest) {
  try {
    // Ambil token dari cookie
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - No session token' },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);
    
    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Invalid session' },
        { status: 401 }
      );
    }
    
    // Debug: log session untuk melihat role
    console.log('Session user:', { pengguna_id: session.pengguna_id, peran: session.peran });
    
    // Cek apakah user adalah admin (peran bisa 'admin' atau 'ADMIN')
    const isAdmin = session.peran === 'admin' || session.peran === 'ADMIN';
    
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat mengupdate perusahaan' },
        { status: 403 }
      );
    }
    
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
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

    const body = await req.json();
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

    // Validasi email jika diubah
    if (body.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.email)) {
        return NextResponse.json(
          { success: false, message: 'Format email tidak valid' },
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

    return NextResponse.json({
      success: true,
      message: 'Perusahaan berhasil diupdate',
      data: {
        id: data.id,
        nama: data.nama,
        logo: data.logo,
        alamat: data.alamat,
        email: data.email,
        telepon: data.telepon,
        website: data.website,
        deskripsi: data.deskripsi,
        dibuat_pada: data.dibuat_pada,
        diperbarui_pada: data.diperbarui_pada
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
// DELETE - Hapus perusahaan (Admin only)
// ============================================
export async function DELETE(req: NextRequest) {
  try {
    // Ambil token dari cookie
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - No session token' },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);
    
    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Invalid session' },
        { status: 401 }
      );
    }
    
    // Cek apakah user adalah admin (peran bisa 'admin' atau 'ADMIN')
    const isAdmin = session.peran === 'admin' || session.peran === 'ADMIN';
    
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat menghapus perusahaan' },
        { status: 403 }
      );
    }
    
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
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
      message: `Perusahaan "${existing.nama}" berhasil dihapus`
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
// PATCH - Partial update perusahaan (Admin only)
// ============================================
export async function PATCH(req: NextRequest) {
  try {
    // Ambil token dari cookie
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - No session token' },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);
    
    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Invalid session' },
        { status: 401 }
      );
    }
    
    // Cek apakah user adalah admin (peran bisa 'admin' atau 'ADMIN')
    const isAdmin = session.peran === 'admin' || session.peran === 'ADMIN';
    
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Hanya admin yang dapat mengupdate perusahaan' },
        { status: 403 }
      );
    }
    
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const action = searchParams.get('action');
    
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

    // Cek perusahaan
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

    let updateData = {};
    let message = 'Perusahaan berhasil diupdate';

    if (action === 'update_logo') {
      const body = await req.json();
      if (!body.logo) {
        return NextResponse.json(
          { success: false, message: 'Logo URL diperlukan' },
          { status: 400 }
        );
      }
      updateData = { logo: body.logo };
      message = 'Logo perusahaan berhasil diupdate';
    } else {
      const body = await req.json();
      
      // Validasi email jika diupdate
      if (body.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(body.email)) {
          return NextResponse.json(
            { success: false, message: 'Format email tidak valid' },
            { status: 400 }
          );
        }
      }
      
      updateData = body;
    }

    const { data, error } = await supabase
      .from('perusahaan')
      .update({
        ...updateData,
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

    return NextResponse.json({
      success: true,
      message,
      data: {
        id: data.id,
        nama: data.nama,
        logo: data.logo,
        alamat: data.alamat,
        email: data.email,
        telepon: data.telepon,
        website: data.website,
        deskripsi: data.deskripsi,
        dibuat_pada: data.dibuat_pada,
        diperbarui_pada: data.diperbarui_pada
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