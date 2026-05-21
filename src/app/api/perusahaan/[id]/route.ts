// app/api/perusahaan/[id]/route.ts
// Perbaikan lengkap untuk semua method

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/session";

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

// ============================================
// GET - Ambil detail perusahaan berdasarkan ID (Public)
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
        { success: false, message: "ID perusahaan diperlukan" },
        { status: 400 }
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: "Format ID perusahaan tidak valid" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data: perusahaan, error } = await supabase
      .from("perusahaan")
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
        lowongan:lowongan (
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
      .eq("id", id)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json(
          { success: false, message: "Perusahaan tidak ditemukan" },
          { status: 404 }
        );
      }
      console.error("[API] Fetch error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal mengambil data perusahaan",
          error: error.message,
        },
        { status: 500 }
      );
    }

    // Format lowongan
    const lowonganList = (perusahaan.lowongan || []).map((item: any) => {
      const isExpired = item.tanggal_berakhir ? new Date(item.tanggal_berakhir) < new Date() : false;
      const aktif = item.is_active && !isExpired;
      
      return {
        id: item.id,
        judul: item.judul,
        lokasi: item.lokasi,
        gaji_minimal: item.gaji_minimal,
        gaji_maksimal: item.gaji_maksimal,
        tipe_pekerjaan: item.tipe_pekerjaan,
        tanggal_berakhir: item.tanggal_berakhir,
        is_active: item.is_active,
        is_expired: isExpired,
        status: aktif ? "Aktif" : isExpired ? "Expired" : "Nonaktif",
        dibuat_pada: item.dibuat_pada,
      };
    });

    // Hitung statistik
    const aktifCount = lowonganList.filter((l: any) => l.is_active === true && !l.is_expired).length;
    const expiredCount = lowonganList.filter((l: any) => l.is_expired === true).length;
    const nonaktifCount = lowonganList.filter((l: any) => l.is_active === false).length;

    return NextResponse.json({
      success: true,
      message: "Berhasil mengambil detail perusahaan",
      data: {
        id: perusahaan.id,
        nama: perusahaan.nama,
        logo: perusahaan.logo,
        alamat: perusahaan.alamat,
        email: perusahaan.email,
        telepon: perusahaan.telepon,
        website: perusahaan.website,
        deskripsi: perusahaan.deskripsi,
        dibuat_pada: perusahaan.dibuat_pada,
        diperbarui_pada: perusahaan.diperbarui_pada,
        statistik: {
          total_lowongan: lowonganList.length,
          lowongan_aktif: aktifCount,
          lowongan_nonaktif: nonaktifCount,
          lowongan_expired: expiredCount,
        },
        lowongan: lowonganList,
      },
    });
  } catch (error) {
    console.error("[API] GET error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
        error: String(error),
      },
      { status: 500 }
    );
  }
}

// ============================================
// PUT - Update perusahaan (Admin only)
// ============================================
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verifikasi session token
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized - No session token" },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);

    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized - Invalid session" },
        { status: 401 }
      );
    }

    // Cek role admin
    const isAdmin = session.peran === "admin" || session.peran === "ADMIN";
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Forbidden - Hanya admin yang dapat mengupdate perusahaan" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID perusahaan diperlukan" },
        { status: 400 }
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: "Format ID perusahaan tidak valid" },
        { status: 400 }
      );
    }

    const body = await req.json();
    
    // Validasi minimal ada data yang diupdate
    if (Object.keys(body).length === 0) {
      return NextResponse.json(
        { success: false, message: "Tidak ada data yang diupdate" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cek apakah perusahaan ada - GUNAKAN maybeSingle
    const { data: existing, error: checkError } = await supabase
      .from("perusahaan")
      .select("id, email, nama")
      .eq("id", id)
      .maybeSingle();

    if (checkError) {
      console.error("[API] Check error:", checkError);
      return NextResponse.json(
        { success: false, message: "Terjadi kesalahan saat memeriksa perusahaan" },
        { status: 500 }
      );
    }

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Perusahaan tidak ditemukan" },
        { status: 404 }
      );
    }

    // Validasi email jika diubah
    if (body.email && body.email !== existing.email) {
      if (!isValidEmail(body.email)) {
        return NextResponse.json(
          { success: false, message: "Format email tidak valid" },
          { status: 400 }
        );
      }

      const { data: duplicateEmail } = await supabase
        .from("perusahaan")
        .select("id")
        .eq("email", body.email)
        .neq("id", id)
        .maybeSingle();

      if (duplicateEmail) {
        return NextResponse.json(
          { success: false, message: "Email sudah digunakan oleh perusahaan lain" },
          { status: 400 }
        );
      }
    }

    // Persiapkan data update
    const updateData: any = {
      diperbarui_pada: new Date().toISOString()
    };
    
    if (body.nama !== undefined && body.nama !== "") updateData.nama = body.nama;
    if (body.logo !== undefined) updateData.logo = body.logo;
    if (body.alamat !== undefined && body.alamat !== "") updateData.alamat = body.alamat;
    if (body.email !== undefined && body.email !== "") updateData.email = body.email;
    if (body.telepon !== undefined) updateData.telepon = body.telepon;
    if (body.website !== undefined) updateData.website = body.website;
    if (body.deskripsi !== undefined) updateData.deskripsi = body.deskripsi;

    // Update perusahaan - GUNAKAN update tanpa .single() dulu
    const { error: updateError } = await supabase
      .from("perusahaan")
      .update(updateData)
      .eq("id", id);

    if (updateError) {
      console.error("[API] Update error:", updateError);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal mengupdate perusahaan",
          error: updateError.message,
        },
        { status: 500 }
      );
    }

    // Ambil data yang sudah diupdate
    const { data: updatedData, error: fetchError } = await supabase
      .from("perusahaan")
      .select("id, nama, logo, alamat, email, telepon, website, deskripsi, dibuat_pada, diperbarui_pada")
      .eq("id", id)
      .single();

    if (fetchError) {
      console.error("[API] Fetch updated error:", fetchError);
      return NextResponse.json(
        {
          success: true,
          message: "Perusahaan berhasil diupdate, namun gagal mengambil data terbaru",
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Perusahaan berhasil diupdate",
      data: updatedData,
    });
  } catch (error) {
    console.error("[API] PUT error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
        error: String(error),
      },
      { status: 500 }
    );
  }
}

// ============================================
// DELETE - Hapus perusahaan (Admin only)
// ============================================
// app/api/perusahaan/[id]/route.ts - Versi dengan CASCADE
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verifikasi session token
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized - No session token" },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);

    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized - Invalid session" },
        { status: 401 }
      );
    }

    const isAdmin = session.peran === "admin" || session.peran === "ADMIN";
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Forbidden - Hanya admin yang dapat menghapus perusahaan" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!id || !isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: "ID perusahaan tidak valid" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cek apakah perusahaan ada
    const { data: existing, error: checkError } = await supabase
      .from("perusahaan")
      .select("id, nama")
      .eq("id", id)
      .maybeSingle();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: "Perusahaan tidak ditemukan" },
        { status: 404 }
      );
    }

    // Cek jumlah lowongan (untuk informasi response)
    const { count: lowonganCount } = await supabase
      .from("lowongan")
      .select("id", { count: "exact", head: true })
      .eq("perusahaan_id", id);

    // Hapus perusahaan (lowongan akan terhapus otomatis karena CASCADE)
    const { error: deleteError } = await supabase
      .from("perusahaan")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("[API] Delete error:", deleteError);
      return NextResponse.json(
        { success: false, message: "Gagal menghapus perusahaan", error: deleteError.message },
        { status: 500 }
      );
    }

    // Response sukses
    const successMessage = lowonganCount && lowonganCount > 0
      ? `Perusahaan "${existing.nama}" dan ${lowonganCount} lowongan terkait berhasil dihapus`
      : `Perusahaan "${existing.nama}" berhasil dihapus`;

    return NextResponse.json({
      success: true,
      message: successMessage,
      data: {
        perusahaan_nama: existing.nama,
        lowongan_terhapus: lowonganCount || 0
      }
    });
  } catch (error) {
    console.error("[API] DELETE error:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server", error: String(error) },
      { status: 500 }
    );
  }
}

// ============================================
// PATCH - Partial update perusahaan (Admin only)
// ============================================
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verifikasi session token
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized - No session token" },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);

    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized - Invalid session" },
        { status: 401 }
      );
    }

    const isAdmin = session.peran === "admin" || session.peran === "ADMIN";
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Forbidden - Hanya admin yang dapat mengupdate perusahaan" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!id || !isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: "ID perusahaan tidak valid" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const supabase = await createClient();

    // Cek apakah perusahaan ada
    const { data: existing, error: checkError } = await supabase
      .from("perusahaan")
      .select("id, email")
      .eq("id", id)
      .maybeSingle();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: "Perusahaan tidak ditemukan" },
        { status: 404 }
      );
    }

    // Validasi email jika diupdate
    if (body.email && body.email !== existing.email) {
      if (!isValidEmail(body.email)) {
        return NextResponse.json(
          { success: false, message: "Format email tidak valid" },
          { status: 400 }
        );
      }

      const { data: duplicateEmail } = await supabase
        .from("perusahaan")
        .select("id")
        .eq("email", body.email)
        .neq("id", id)
        .maybeSingle();

      if (duplicateEmail) {
        return NextResponse.json(
          { success: false, message: "Email sudah digunakan oleh perusahaan lain" },
          { status: 400 }
        );
      }
    }

    // Partial update
    const updateData = { ...body, diperbarui_pada: new Date().toISOString() };
    
    const { error } = await supabase
      .from("perusahaan")
      .update(updateData)
      .eq("id", id);

    if (error) {
      console.error("[API] Patch error:", error);
      return NextResponse.json(
        { success: false, message: "Gagal mengupdate perusahaan", error: error.message },
        { status: 500 }
      );
    }

    // Ambil data terbaru
    const { data: updatedData } = await supabase
      .from("perusahaan")
      .select("*")
      .eq("id", id)
      .single();

    return NextResponse.json({
      success: true,
      message: "Perusahaan berhasil diupdate",
      data: updatedData,
    });
  } catch (error) {
    console.error("[API] PATCH error:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan pada server", error: String(error) },
      { status: 500 }
    );
  }
}