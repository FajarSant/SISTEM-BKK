import { NextRequest, NextResponse } from "next/server";
import Papa from "papaparse";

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
        const judul = (row.judul || "").trim();
        const deskripsi = (row.deskripsi || "").trim();
        const tipe_pekerjaan = (row["tipe pekerjaan"] || row.tipe_pekerjaan || "").trim().toUpperCase();

        // Validasi required fields
        if (!judul || !deskripsi || !tipe_pekerjaan) {
          previewItems.push({
            status: "error",
            data: row,
            error: "Kolom wajib diisi: Judul, Deskripsi, Tipe Pekerjaan",
          });
          return;
        }

        // Validasi tipe pekerjaan
        if (
          !["FULLTIME", "PARTTIME", "MAGANG", "FREELANCE", "KONTRAK"].includes(
            tipe_pekerjaan
          )
        ) {
          previewItems.push({
            status: "error",
            data: row,
            error:
              "Tipe pekerjaan harus: FULLTIME, PARTTIME, MAGANG, FREELANCE, atau KONTRAK",
          });
          return;
        }

        // Validasi gaji
        const gaji_minimal = (row["gaji minimal"] || row.gaji_minimal || "").trim();
        const gaji_maksimal = (row["gaji maksimal"] || row.gaji_maksimal || "").trim();

        if (gaji_minimal && isNaN(Number(gaji_minimal))) {
          previewItems.push({
            status: "error",
            data: row,
            error: "Gaji minimal harus berupa angka",
          });
          return;
        }

        if (gaji_maksimal && isNaN(Number(gaji_maksimal))) {
          previewItems.push({
            status: "error",
            data: row,
            error: "Gaji maksimal harus berupa angka",
          });
          return;
        }

        previewItems.push({
          status: "pending",
          data: {
            judul,
            deskripsi,
            persyaratan: (row.persyaratan || "").trim() || undefined,
            lokasi: (row.lokasi || "").trim() || undefined,
            gaji_minimal: gaji_minimal || undefined,
            gaji_maksimal: gaji_maksimal || undefined,
            tipe_pekerjaan,
            tanggal_berakhir: (row["tanggal berakhir"] || row.tanggal_berakhir || "").trim() || undefined,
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
