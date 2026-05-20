// src/types/perusahaan.ts
export interface LowonganRingkasan {
  id: string;
  judul: string;
  lokasi: string | null;
  is_active: boolean;
  dibuat_pada: string;
  tipe_pekerjaan: string;
  tanggal_berakhir: string | null;
}

export interface Perusahaan {
  id: string;
  nama: string;
  logo: string | null;
  alamat: string | null;
  email: string | null;
  telepon: string | null;
  website: string | null;
  deskripsi: string | null;
  dibuat_pada: string;
  diperbarui_pada: string;
  lowongan?: LowonganRingkasan[];
  total_lowongan?: number;
}

export interface PerusahaanFormData {
  nama: string;
  logo: string;
  alamat: string;
  email: string;
  telepon: string;
  website: string;
  deskripsi: string;
}

export interface PerusahaanStats {
  total: number;
  totalLowongan: number;
  totalLowonganAktif: number;
  rataRataLowongan: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}