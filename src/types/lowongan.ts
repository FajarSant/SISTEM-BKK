// src/types/lowongan.ts
export type TipePekerjaan = 'FULLTIME' | 'PARTTIME' | 'MAGANG' | 'FREELANCE' | 'KONTRAK';
export type StatusLamaran = 'DIPROSES' | 'DITINJAU' | 'DITERIMA' | 'DITOLAK';

export interface Perusahaan {
  id: number;
  nama: string;
  logo?: string;
  alamat: string;
  email: string;
  telepon?: string;
  website?: string;
  deskripsi?: string;
}

export interface Lowongan {
  id: number;
  perusahaan_id: number;
  judul: string;
  deskripsi: string;
  persyaratan?: string;
  lokasi?: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  tipe_pekerjaan: TipePekerjaan;
  tanggal_berakhir?: string;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
  perusahaan?: Perusahaan;
  jumlah_pelamar?: number;
}

export interface CreateLowonganDTO {
  perusahaan_id: number;
  judul: string;
  deskripsi: string;
  persyaratan?: string;
  lokasi?: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  tipe_pekerjaan: TipePekerjaan;
  tanggal_berakhir?: string;
}

export interface UpdateLowonganDTO extends Partial<CreateLowonganDTO> {
  is_active?: boolean;
}

export interface Lamaran {
  id: number;
  pengguna_id: number;
  lowongan_id: number;
  status: StatusLamaran;
  resume_url?: string;
  catatan?: string;
  tanggal_lamar: string;
  diperbarui_pada: string;
  pengguna?: {
    nama: string;
    nisn: string;
    email: string;
  };
}