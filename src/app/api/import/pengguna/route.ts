import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Papa from "papaparse";
import bcrypt from "bcrypt";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

interface ParsedRow {
  nisn: string;
  nama: string;
  email: string;
  password?: string;
  kata_sandi?: string;
  peran: string;
  telepon?: string;
  alamat?: string;
  tanggal_lahir?: string;
  jenis_kelamin?: string;
  angkatan?: string;
  jurusan?: string;
  status_saat_ini?: string;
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

    let successCount = 0;
    let failCount = 0;
    const errors: { row: number; error: string }[] = [];

    // Proses setiap row
    for (let i = 0; i < (result.data as any[]).length; i++) {
      const row = (result.data as any[])[i];

      try {
        const nisn = (row.nisn || "").trim();
        const nama = (row.nama || "").trim();
        const email = (row.email || "").trim();
        const password = (row.password || "").trim();
        const peran = (row.peran || "").trim().toLowerCase();

        // Validasi required fields
        if (!nisn || !nama || !email || !password || !peran) {
          failCount++;
          errors.push({ row: i + 2, error: "Kolom wajib tidak lengkap" });
          continue;
        }

        // Validasi format email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          failCount++;
          errors.push({ row: i + 2, error: "Format email tidak valid" });
          continue;
        }

        // Validasi peran
        if (!["admin", "siswa", "alumni", "guru"].includes(peran)) {
          failCount++;
          errors.push({ row: i + 2, error: "Peran tidak valid" });
          continue;
        }

        // Validasi NISN
        if (!/^\d{10}$/.test(nisn)) {
          failCount++;
          errors.push({ row: i + 2, error: "NISN harus 10 digit" });
          continue;
        }

        // Cek duplikasi NISN
        const { data: existingNISN } = await supabase
          .from("pengguna")
          .select("id")
          .eq("nisn", nisn)
          .single();

        if (existingNISN) {
          failCount++;
          errors.push({ row: i + 2, error: "NISN sudah terdaftar" });
          continue;
        }

        // Cek duplikasi Email
        const { data: existingEmail } = await supabase
          .from("pengguna")
          .select("id")
          .eq("email", email)
          .single();

        if (existingEmail) {
          failCount++;
          errors.push({ row: i + 2, error: "Email sudah terdaftar" });
          continue;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Prepare data for insertion
        const insertData = {
          nisn,
          nama,
          email,
          kata_sandi: hashedPassword,
          peran,
          telepon: (row.telepon || "").trim() || null,
          alamat: (row.alamat || "").trim() || null,
          tanggal_lahir: (row.tanggal_lahir || "").trim() || null,
          jenis_kelamin: (row.jenis_kelamin || "").trim() || null,
          angkatan: (row.angkatan || "").trim()
            ? parseInt((row.angkatan || "").trim())
            : null,
          jurusan: (row.jurusan || "").trim() || null,
          status_saat_ini: (row.status_saat_ini || "SEKOLAH").trim() || "SEKOLAH",
          is_active: true,
        };

        // Insert ke database
        const { error: insertError } = await supabase
          .from("pengguna")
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
        errors: errors.length > 0 ? errors.slice(0, 10) : undefined, // Return first 10 errors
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
