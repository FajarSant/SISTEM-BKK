export type StatusPekerjaan = 'mencari_kerja' | 'bekerja' | 'kuliah' | 'wirausaha' | 'tidak_bekerja';

export interface CreateRiwayatStatusRequest {
  pengguna_id: string;
  status_lama?: StatusPekerjaan;
  status_baru: StatusPekerjaan;
  keterangan?: string;
  
  // Untuk yang bekerja
  nama_perusahaan?: string;
  posisi?: string;
  tanggal_mulai_kerja?: Date | string;
  gaji_perkiraan?: number;
  
  // Untuk yang kuliah
  nama_universitas?: string;
  jurusan_kuliah?: string;
  semester?: number;
  
  tanggal_mulai?: Date | string;
  tanggal_selesai?: Date | string | null;
}

export interface UpdateRiwayatStatusRequest {
  keterangan?: string;
  nama_perusahaan?: string;
  posisi?: string;
  tanggal_mulai_kerja?: Date | string;
  gaji_perkiraan?: number;
  nama_universitas?: string;
  jurusan_kuliah?: string;
  semester?: number;
  tanggal_mulai?: Date | string;
  tanggal_selesai?: Date | string | null;
}

export interface RiwayatStatusResponse {
  id: string;
  pengguna_id: string;
  status_lama: StatusPekerjaan | null;
  status_baru: StatusPekerjaan;
  keterangan: string | null;
  nama_perusahaan: string | null;
  posisi: string | null;
  tanggal_mulai_kerja: string | null;
  gaji_perkiraan: number | null;
  nama_universitas: string | null;
  jurusan_kuliah: string | null;
  semester: number | null;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  dibuat_pada: string;
}