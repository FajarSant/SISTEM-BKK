// types/profile.ts
export interface UserProfile {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: 'siswa' | 'alumni' | 'admin' | 'perusahaan';
  telepon: string | null;
  alamat: string | null;
  bio: string | null;
  tanggal_lahir: string | null;
  jenis_kelamin: 'L' | 'P' | null;
  angkatan: number | null;
  jurusan: string | null;
  status_saat_ini: 'SEKOLAH' | 'KULIAH' | 'BEKERJA' | 'MENCARI_KERJA' | 'WIRAUSAHA';
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
}

export interface UpdateProfileData {
  telepon?: string;
  alamat?: string;
  bio?: string;
  tanggal_lahir?: string;
  jenis_kelamin?: 'L' | 'P';
  angkatan?: number;
  jurusan?: string;
  status_saat_ini?: string;
}