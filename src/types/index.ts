// src/types/index.ts
export type PeranPengguna = 'admin' | 'siswa' | 'alumni'
export type TipePekerjaan = 'FULLTIME' | 'PARTTIME' | 'MAGANG' | 'FREELANCE' | 'KONTRAK'
export type StatusPekerjaan = 'SEKOLAH' | 'KULIAH' | 'BEKERJA' | 'MENGANGGUR' | 'MAGANG'
export type StatusLamaran = 'DIPROSES' | 'DITINJAU' | 'DITERIMA' | 'DITOLAK'

export interface Pengguna {
  id: number
  nisn: string
  nama: string
  email: string
  peran: PeranPengguna
  telepon?: string
  alamat?: string
  tanggal_lahir?: string
  jenis_kelamin?: 'L' | 'P'
  angkatan?: number
  jurusan?: string
  status_saat_ini: StatusPekerjaan
  is_active: boolean
  dibuat_pada?: string
  diperbarui_pada?: string
}

export interface LoginResponse {
  success: boolean
  user?: Omit<Pengguna, 'kata_sandi'>
  token?: string
  message?: string
}

export interface Lowongan {
  id: number
  perusahaan_id: number
  judul: string
  deskripsi: string
  persyaratan?: string
  lokasi?: string
  gaji_minimal?: number
  gaji_maksimal?: number
  tipe_pekerjaan: TipePekerjaan
  tanggal_berakhir?: string
  is_active: boolean
  dibuat_pada: string
  diperbarui_pada: string
  perusahaan?: {
    nama: string
    logo?: string
  }
}

export interface Lamaran {
  id: number
  pengguna_id: number
  lowongan_id: number
  status: StatusLamaran
  resume_url?: string
  catatan?: string
  tanggal_lamar: string
  diperbarui_pada: string
}