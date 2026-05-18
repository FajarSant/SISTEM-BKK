import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Papa from "papaparse";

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

interface PreviewItem {
  status: "pending" | "error";
  data?: ParsedRow;
  error?: string;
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

    const previewItems: PreviewItem[] = [];

    // Validasi setiap row
    (result.data as any[]).forEach((row, index) => {
      try {
        const nisn = (row.nisn || "").trim();
        const nama = (row.nama || "").trim();
        const email = (row.email || "").trim();
        const password = (row.password || "").trim();
        const peran = (row.peran || "").trim().toLowerCase();

        // Validasi required fields
        if (!nisn || !nama || !email || !password || !peran) {
          previewItems.push({
            status: "error",
            data: row,
            error: "Kolom wajib diisi: NISN, Nama, Email, Password, Peran",
          });
          return;
        }

        // Validasi format email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          previewItems.push({
            status: "error",
            data: row,
            error: "Format email tidak valid",
          });
          return;
        }

        // Validasi peran
        if (!["admin", "siswa", "alumni", "guru"].includes(peran)) {
          previewItems.push({
            status: "error",
            data: row,
            error: "Peran harus: admin, siswa, alumni, atau guru",
          });
          return;
        }

        // Validasi NISN (hanya angka, 10 digit)
        if (!/^\d{10}$/.test(nisn)) {
          previewItems.push({
            status: "error",
            data: row,
            error: "NISN harus 10 digit angka",
          });
          return;
        }

        previewItems.push({
          status: "pending",
          data: {
            nisn,
            nama,
            email,
            password,
            peran,
            telepon: (row.telepon || "").trim() || undefined,
            alamat: (row.alamat || "").trim() || undefined,
            tanggal_lahir: (row.tanggal_lahir || "").trim() || undefined,
            jenis_kelamin: (row.jenis_kelamin || "").trim() || undefined,
            angkatan: (row.angkatan || "").trim() || undefined,
            jurusan: (row.jurusan || "").trim() || undefined,
            status_saat_ini: (row.status_saat_ini || "SEKOLAH").trim() || "SEKOLAH",
          },
        });
      } catch (error) {
        previewItems.push({
          status: "error",
          data: row,
          error: "Terjadi kesalahan saat memproses baris ini",
        });
      }
    });

    return NextResponse.json({
      success: true,
      data: previewItems,
    });
  } catch (error) {
    console.error("Preview error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat membaca file" },
      { status: 500 }
    );
  }
}
