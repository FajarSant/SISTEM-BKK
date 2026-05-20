// src/types/lowongan.ts
export type TipePekerjaan = "FULLTIME" | "PARTTIME" | "MAGANG" | "FREELANCE" | "KONTRAK";

export interface Perusahaan {
  id: string;
  nama: string;
  logo?: string | null;
  alamat?: string | null;
  email?: string | null;
  telepon?: string | null;
  website?: string | null;
  deskripsi?: string | null;
}

export interface Lowongan {
  id: string;
  perusahaan_id: string;
  judul: string;
  deskripsi: string;
  persyaratan: string | null;
  lokasi: string | null;
  gaji_minimal: number | null;
  gaji_maksimal: number | null;
  tipe_pekerjaan: TipePekerjaan;
  tanggal_berakhir: string | null;
  sisa_hari: number | null;
  is_expired: boolean;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
  perusahaan?: Perusahaan | null;
}

export interface LowonganFormData {
  perusahaan_id: string;  // WAJIB - untuk memilih perusahaan
  judul: string;
  deskripsi: string;
  persyaratan: string;
  lokasi: string;
  gaji_minimal: string;
  gaji_maksimal: string;
  tipe_pekerjaan: TipePekerjaan;
  tanggal_berakhir: string;
  is_active: boolean;
}

export interface LowonganStats {
  total: number;
  aktif: number;
  nonaktif: number;
  fulltime: number;
  parttime: number;
  magang: number;
  freelance: number;
  kontrak: number;
  rataRataGaji: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    total_pages: number;
  };
}