import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Papa from "papaparse";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

interface ParsedRow {
  judul: string;
  deskripsi: string;
  persyaratan?: string;
  lokasi?: string;
  gaji_minimal?: string;
  gaji_maksimal?: string;
  tipe_pekerjaan: string;
  tanggal_berakhir?: string;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "File tidak ditemukan" },
        { status: 400 }
      );
    }

    const text = await file.text();
    const result = Papa.parse(text, {
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      transformHeader: (h: string) => h.trim().toLowerCase(),
    });

    if (result.errors.length > 0 || result.data.length === 0) {
      return NextResponse.json(
        { error: "Format CSV tidak valid atau file kosong" },
        { status: 400 }
      );
    }

    // Get current user untuk mendapatkan perusahaan_id (sesuaikan dengan struktur data Anda)
    const authHeader = request.headers.get("authorization");
    let perusahaan_id = ""; // Default atau ambil dari user

    let successCount = 0;
    let failCount = 0;
    const errors: { row: number; error: string }[] = [];

    // Proses setiap row
    for (let i = 0; i < (result.data as any[]).length; i++) {
      const row = (result.data as any[])[i];

      try {
        const judul = (row.judul || "").trim();
        const deskripsi = (row.deskripsi || "").trim();
        const tipe_pekerjaan = (row["tipe pekerjaan"] || row.tipe_pekerjaan || "").trim().toUpperCase();

        // Validasi required fields
        if (!judul || !deskripsi || !tipe_pekerjaan) {
          failCount++;
          errors.push({ row: i + 2, error: "Kolom wajib tidak lengkap" });
          continue;
        }

        // Validasi tipe pekerjaan
        if (
          !["FULLTIME", "PARTTIME", "MAGANG", "FREELANCE", "KONTRAK"].includes(
            tipe_pekerjaan
          )
        ) {
          failCount++;
          errors.push({ row: i + 2, error: "Tipe pekerjaan tidak valid" });
          continue;
        }

        // Validasi dan parsing gaji
        const gaji_minimal = (row["gaji minimal"] || row.gaji_minimal || "").trim();
        const gaji_maksimal = (row["gaji maksimal"] || row.gaji_maksimal || "").trim();

        let gaji_min: number | null = null;
        let gaji_max: number | null = null;

        if (gaji_minimal) {
          const gajiMin = Number(gaji_minimal);
          if (isNaN(gajiMin)) {
            failCount++;
            errors.push({ row: i + 2, error: "Gaji minimal harus berupa angka" });
            continue;
          }
          gaji_min = gajiMin;
        }

        if (gaji_maksimal) {
          const gajiMax = Number(gaji_maksimal);
          if (isNaN(gajiMax)) {
            failCount++;
            errors.push({ row: i + 2, error: "Gaji maksimal harus berupa angka" });
            continue;
          }
          gaji_max = gajiMax;
        }

        // Prepare data for insertion
        const insertData = {
          perusahaan_id: perusahaan_id || null, // Sesuaikan dengan kebutuhan
          judul,
          deskripsi,
          persyaratan: (row.persyaratan || "").trim() || null,
          lokasi: (row.lokasi || "").trim() || null,
          gaji_minimal: gaji_min,
          gaji_maksimal: gaji_max,
          tipe_pekerjaan,
          tanggal_berakhir: (row["tanggal berakhir"] || row.tanggal_berakhir || "").trim() || null,
          is_active: true,
        };

        // Insert ke database
        const { error: insertError } = await supabase
          .from("lowongan")
          .insert([insertData]);

        if (insertError) {
          failCount++;
          errors.push({ row: i + 2, error: insertError.message });
          continue;
        }

        successCount++;
      } catch (error: any) {
        failCount++;
        errors.push({
          row: i + 2,
          error: error?.message || "Terjadi kesalahan saat memproses baris",
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        total: result.data.length,
        success: successCount,
        failed: failCount,
        errors: errors.length > 0 ? errors.slice(0, 10) : undefined,
      },
    });
  } catch (error: any) {
    console.error("Import error:", error);
    return NextResponse.json(
      { error: error?.message || "Terjadi kesalahan saat import" },
      { status: 500 }
    );
  }
}
