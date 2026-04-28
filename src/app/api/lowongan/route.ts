// app/api/lowongan/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Helper validasi UUID
function isValidUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

// Helper format gaji
function formatGaji(min: number | null, max: number | null): string {
  if (min && max) {
    return `Rp ${min.toLocaleString()} - ${max.toLocaleString()}`;
  }
  if (min) {
    return `Mulai Rp ${min.toLocaleString()}`;
  }
  if (max) {
    return `Hingga Rp ${max.toLocaleString()}`;
  }
  return "Gaji dinegosiasikan";
}

// ============================================
// GET - Ambil semua lowongan (Public)
// ============================================
export async function GET(req: NextRequest) {
  const startTime = Date.now();

  try {
    const { searchParams } = new URL(req.url);

    // Parse parameters with defaults
    const limit = Math.min(parseInt(searchParams.get("limit") || "10"), 50); // Max 50 items
    const page = Math.max(parseInt(searchParams.get("page") || "1"), 1);

    // Filter parameters - SUPPORT BOTH PARAMETER NAMES for compatibility
    const tipePekerjaan =
      searchParams.get("tipe_pekerjaan") ||
      searchParams.get("jenis") ||
      searchParams.get("tipe");
    const search = searchParams.get("search") || searchParams.get("keyword");
    const lokasi = searchParams.get("lokasi");
    const perusahaan_id = searchParams.get("perusahaan_id");
    const include_inactive = searchParams.get("include_inactive") === "true";
    const include_expired = searchParams.get("include_expired") === "true";

    // Log request for debugging

    const supabase = await createClient();

    // Build query
    let query = supabase.from("lowongan").select(
      `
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
      `,
      { count: "exact" },
    );

    // 1. Filter is_active (default hanya yang aktif)
    if (!include_inactive) {
      query = query.eq("is_active", true);
    }

    // 2. Filter tanggal expired (default exclude expired)
    if (!include_expired) {
      const today = new Date().toISOString().split("T")[0];
      query = query.or(
        `tanggal_berakhir.is.null,tanggal_berakhir.gte.${today}`,
      );
    }

    // 3. Filter tipe pekerjaan (CRITICAL FOR FILTERING)
    if (tipePekerjaan && tipePekerjaan !== "all" && tipePekerjaan !== "") {
      query = query.eq("tipe_pekerjaan", tipePekerjaan.toUpperCase());
    }

    // 4. Filter lokasi
    if (lokasi && lokasi !== "") {
      query = query.ilike("lokasi", `%${lokasi}%`);
    }

    // 5. Filter perusahaan
    if (perusahaan_id) {
      if (!isValidUUID(perusahaan_id)) {
        return NextResponse.json(
          { success: false, message: "Format perusahaan_id tidak valid" },
          { status: 400 },
        );
      }
      query = query.eq("perusahaan_id", perusahaan_id);
    }

    // 6. Filter pencarian
    if (search && search !== "") {
      query = query.or(`judul.ilike.%${search}%,deskripsi.ilike.%${search}%`);
    }

    // Get total count first
    const { count: totalCount, error: countError } = await query;

    if (countError) {
      console.error("[API] Count error:", countError);
    }

    // Apply pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    // Sorting
    query = query.order("dibuat_pada", { ascending: false });

    // Execute query
    const { data, error } = await query;

    if (error) {
      console.error("[API] Query error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal mengambil data lowongan",
          error: error.message,
        },
        { status: 500 },
      );
    }

    // Format response
    const items = data?.map((item: any) => {
      // Handle perusahaan (bisa array atau object)
      let perusahaanData = null;
      if (item.perusahaan) {
        if (Array.isArray(item.perusahaan) && item.perusahaan.length > 0) {
          perusahaanData = item.perusahaan[0];
        } else if (!Array.isArray(item.perusahaan)) {
          perusahaanData = item.perusahaan;
        }
      }

      // Hitung sisa hari
      let sisaHari = null;
      let isExpired = false;
      if (item.tanggal_berakhir) {
        const today = new Date();
        const endDate = new Date(item.tanggal_berakhir);
        const diffTime = endDate.getTime() - today.getTime();
        sisaHari = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        isExpired = sisaHari < 0;
      }

      return {
        id: item.id,
        judul: item.judul,
        deskripsi_singkat:
          item.deskripsi?.substring(0, 150) +
          (item.deskripsi?.length > 150 ? "..." : ""),
        perusahaan: {
          id: perusahaanData?.id,
          nama: perusahaanData?.nama || "Perusahaan",
          logo: perusahaanData?.logo || null,
        },
        lokasi: item.lokasi || "Lokasi tidak disebutkan",
        gaji: formatGaji(item.gaji_minimal, item.gaji_maksimal),
        gaji_minimal: item.gaji_minimal,
        gaji_maksimal: item.gaji_maksimal,
        tipe_pekerjaan: item.tipe_pekerjaan,
        tanggal_berakhir: item.tanggal_berakhir,
        sisa_hari: sisaHari,
        is_expired: isExpired,
        is_active: item.is_active,
        dibuat_pada: item.dibuat_pada,
      };
    });

    const executionTime = Date.now() - startTime;

    return NextResponse.json({
      success: true,
      message: "Berhasil mengambil data lowongan",
      data: items || [],
      pagination: {
        page,
        limit,
        total: totalCount || 0,
        total_pages: Math.ceil((totalCount || 0) / limit),
      },
      filters: {
        tipe_pekerjaan: tipePekerjaan || null,
        search: search || null,
        lokasi: lokasi || null,
      },
    });
  } catch (error) {
    console.error("[API] Unexpected error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
        error: String(error),
      },
      { status: 500 },
    );
  }
}

// ============================================
// POST - Buat lowongan baru (Admin/Company)
// ============================================
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validasi required fields
    const required = ["perusahaan_id", "judul", "deskripsi", "tipe_pekerjaan"];
    const missing = required.filter((f) => !body[f]);

    if (missing.length > 0) {
      return NextResponse.json(
        { success: false, message: `Field wajib diisi: ${missing.join(", ")}` },
        { status: 400 },
      );
    }

    // Validasi UUID perusahaan
    if (!isValidUUID(body.perusahaan_id)) {
      return NextResponse.json(
        { success: false, message: "Format perusahaan_id tidak valid" },
        { status: 400 },
      );
    }

    // Validasi tipe pekerjaan
    const validTipe = [
      "FULLTIME",
      "PARTTIME",
      "MAGANG",
      "FREELANCE",
      "KONTRAK",
    ];
    if (!validTipe.includes(body.tipe_pekerjaan.toUpperCase())) {
      return NextResponse.json(
        {
          success: false,
          message: `Tipe pekerjaan tidak valid. Pilih: ${validTipe.join(", ")}`,
        },
        { status: 400 },
      );
    }

    // Validasi gaji
    if (
      body.gaji_minimal &&
      body.gaji_maksimal &&
      body.gaji_minimal > body.gaji_maksimal
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Gaji minimal tidak boleh lebih besar dari gaji maksimal",
        },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    // Cek apakah perusahaan ada
    const { data: perusahaan, error: perusahaanError } = await supabase
      .from("perusahaan")
      .select("id, nama")
      .eq("id", body.perusahaan_id)
      .single();

    if (perusahaanError || !perusahaan) {
      return NextResponse.json(
        { success: false, message: "Perusahaan tidak ditemukan" },
        { status: 404 },
      );
    }

    // Insert lowongan
    const { data, error } = await supabase
      .from("lowongan")
      .insert({
        perusahaan_id: body.perusahaan_id,
        judul: body.judul,
        deskripsi: body.deskripsi,
        persyaratan: body.persyaratan || null,
        lokasi: body.lokasi || null,
        gaji_minimal: body.gaji_minimal || null,
        gaji_maksimal: body.gaji_maksimal || null,
        tipe_pekerjaan: body.tipe_pekerjaan.toUpperCase(),
        tanggal_berakhir: body.tanggal_berakhir || null,
        is_active: body.is_active !== undefined ? body.is_active : true,
      })
      .select()
      .single();

    if (error) {
      console.error("[API] Insert error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal membuat lowongan",
          error: error.message,
        },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Lowongan berhasil dibuat",
        data: {
          id: data.id,
          judul: data.judul,
          perusahaan: perusahaan.nama,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[API] POST error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
        error: String(error),
      },
      { status: 500 },
    );
  }
}

// ============================================
// PUT - Update lowongan (Admin/Company)
// ============================================
export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID lowongan diperlukan" },
        { status: 400 },
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: "Format ID lowongan tidak valid" },
        { status: 400 },
      );
    }

    const body = await req.json();
    const supabase = await createClient();

    // Cek apakah lowongan ada
    const { data: existing, error: checkError } = await supabase
      .from("lowongan")
      .select("id")
      .eq("id", id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: "Lowongan tidak ditemukan" },
        { status: 404 },
      );
    }

    // Update tipe pekerjaan jika ada
    if (body.tipe_pekerjaan) {
      const validTipe = [
        "FULLTIME",
        "PARTTIME",
        "MAGANG",
        "FREELANCE",
        "KONTRAK",
      ];
      if (!validTipe.includes(body.tipe_pekerjaan.toUpperCase())) {
        return NextResponse.json(
          { success: false, message: "Tipe pekerjaan tidak valid" },
          { status: 400 },
        );
      }
      body.tipe_pekerjaan = body.tipe_pekerjaan.toUpperCase();
    }

    // Update lowongan
    const { data, error } = await supabase
      .from("lowongan")
      .update({
        ...body,
        diperbarui_pada: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("[API] Update error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal mengupdate lowongan",
          error: error.message,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Lowongan berhasil diupdate",
      data: {
        id: data.id,
        judul: data.judul,
        updated_at: data.diperbarui_pada,
      },
    });
  } catch (error) {
    console.error("[API] PUT error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
        error: String(error),
      },
      { status: 500 },
    );
  }
}

// ============================================
// DELETE - Hapus lowongan (Admin/Company)
// ============================================
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID lowongan diperlukan" },
        { status: 400 },
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: "Format ID lowongan tidak valid" },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    // Cek apakah lowongan ada
    const { data: existing, error: checkError } = await supabase
      .from("lowongan")
      .select("id, judul")
      .eq("id", id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: "Lowongan tidak ditemukan" },
        { status: 404 },
      );
    }

    // Delete lowongan
    const { error } = await supabase.from("lowongan").delete().eq("id", id);

    if (error) {
      console.error("[API] Delete error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal menghapus lowongan",
          error: error.message,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: `Lowongan "${existing.judul}" berhasil dihapus`,
    });
  } catch (error) {
    console.error("[API] DELETE error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
        error: String(error),
      },
      { status: 500 },
    );
  }
}

// ============================================
// PATCH - Partial update (toggle active, dll)
// ============================================
export async function PATCH(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const action = searchParams.get("action");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID lowongan diperlukan" },
        { status: 400 },
      );
    }

    if (!isValidUUID(id)) {
      return NextResponse.json(
        { success: false, message: "Format ID lowongan tidak valid" },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    // Cek lowongan
    const { data: existing, error: checkError } = await supabase
      .from("lowongan")
      .select("id, is_active, judul")
      .eq("id", id)
      .single();

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: "Lowongan tidak ditemukan" },
        { status: 404 },
      );
    }

    let updateData = {};
    let message = "";

    if (action === "toggle_active") {
      updateData = { is_active: !existing.is_active };
      message = `Lowongan ${!existing.is_active ? "diaktifkan" : "dinonaktifkan"}`;
    } else {
      const body = await req.json();

      // Validasi tipe pekerjaan jika diupdate
      if (body.tipe_pekerjaan) {
        const validTipe = [
          "FULLTIME",
          "PARTTIME",
          "MAGANG",
          "FREELANCE",
          "KONTRAK",
        ];
        if (!validTipe.includes(body.tipe_pekerjaan.toUpperCase())) {
          return NextResponse.json(
            { success: false, message: "Tipe pekerjaan tidak valid" },
            { status: 400 },
          );
        }
        body.tipe_pekerjaan = body.tipe_pekerjaan.toUpperCase();
      }

      updateData = body;
      message = "Lowongan berhasil diupdate";
    }

    const { data, error } = await supabase
      .from("lowongan")
      .update({
        ...updateData,
        diperbarui_pada: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("[API] Patch error:", error);
      return NextResponse.json(
        {
          success: false,
          message: "Gagal mengupdate lowongan",
          error: error.message,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message,
      data: {
        id: data.id,
        judul: data.judul,
        is_active: data.is_active,
      },
    });
  } catch (error) {
    console.error("[API] PATCH error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
        error: String(error),
      },
      { status: 500 },
    );
  }
}
