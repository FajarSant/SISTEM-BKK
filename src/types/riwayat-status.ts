// src/types/riwayat-status.ts
export type StatusPekerjaan = 'SEKOLAH' | 'KULIAH' | 'BEKERJA' | 'MENGANGGUR' | 'MAGANG';

export interface StatusDetail {
  nama_perusahaan?: string;
  posisi?: string;
  gaji_perkiraan?: number;
  nama_universitas?: string;
  jurusan_kuliah?: string;
  semester?: number;
}

export interface StatusTerbaru {
  status: StatusPekerjaan;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  detail: StatusDetail | null;
  keterangan: string | null;
}

export interface PenggunaWithStatus {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: string;
  telepon: string | null;
  angkatan: number | null;
  jurusan: string | null;
  is_active: boolean;
  status_saat_ini: StatusPekerjaan;
  status_terbaru: StatusTerbaru | null;
}

export interface PenggunaStats {
  total: number;
  aktif: number;
  nonaktif: number;
  bekerja: number;
  kuliah: number;
  sekolah: number;
  menganggur: number;
  magang: number;
}