// src/types/index.ts

// ============== ENUM / UNION TYPES ==============
export type PeranPengguna = "admin" | "siswa" | "alumni";
export type TipePekerjaan =
  | "FULLTIME"
  | "PARTTIME"
  | "MAGANG"
  | "FREELANCE"
  | "KONTRAK";
export type StatusPekerjaan =
  | "SEKOLAH"
  | "KULIAH"
  | "BEKERJA"
  | "MENGANGGUR"
  | "MAGANG";
export type StatusLamaran = "DIPROSES" | "DITINJAU" | "DITERIMA" | "DITOLAK";

export type JenisKelamin = "L" | "P";
export type StatusPerusahaan =
  | "aktif"
  | "nonaktif"
  | "pending"
  | "verifikasi"
  | "ditolak";
export type StatusLowongan = "aktif" | "ditutup" | "expired" | "draft";
export type StatusNotifikasi = "dibaca" | "belum_dibaca";
export type TipeNotifikasi = "info" | "success" | "warning" | "error";

// ============== USER / PENGGUNA ==============
export interface Pengguna {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: PeranPengguna;
  telepon: string | null;
  alamat: string | null;
  bio: string | null;
  tanggal_lahir: string | null;
  jenis_kelamin: JenisKelamin | null;
  angkatan: number | null;
  jurusan: string | null;
  status_saat_ini: StatusPekerjaan;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
}

export interface PenggunaFormData {
  nisn: string;
  nama: string;
  email: string;
  kata_sandi: string;
  peran: PeranPengguna;
  telepon: string;
  alamat: string;
  bio: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  angkatan: string;
  jurusan: string;
  status_saat_ini: StatusPekerjaan;
  is_active: boolean;
}

export interface PenggunaStats {
  total: number;
  aktif: number;
  nonaktif: number;
  siswa: number;
  alumni: number;
  admin: number;
  bekerja: number;
  kuliah: number;
  sekolah: number;
  menganggur: number;
  magang: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
// Untuk registrasi
export interface RegisterData {
  nisn: string;
  nama: string;
  email: string;
  password: string;
  peran: PeranPengguna;
  telepon?: string;
  alamat?: string;
  angkatan?: number;
  jurusan?: string;
}

// Update profil
export interface UpdateProfileData {
  nama?: string;
  telepon?: string;
  alamat?: string;
  tanggal_lahir?: string;
  jenis_kelamin?: JenisKelamin;
  angkatan?: number;
  jurusan?: string;
  status_saat_ini?: StatusPekerjaan;
  foto_profil?: string;
  cv_url?: string;
  portfolio_url?: string;
}

// ============== PERUSAHAAN ==============
export interface Perusahaan {
  id: number;
  nama: string;
  email: string;
  password?: string;
  nomor_hp?: string;
  alamat?: string;
  website?: string;
  logo?: string;
  deskripsi?: string;
  bidang_usaha?: string;
  jumlah_karyawan?: string;
  status: StatusPerusahaan;
  catatan_admin?: string;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
  last_login?: string;
}

// Registrasi perusahaan
export interface RegisterPerusahaanData {
  nama: string;
  email: string;
  password: string;
  nomor_hp?: string;
  alamat?: string;
  website?: string;
  bidang_usaha?: string;
}

// Update perusahaan
export interface UpdatePerusahaanData {
  nama?: string;
  nomor_hp?: string;
  alamat?: string;
  website?: string;
  logo?: string;
  deskripsi?: string;
  bidang_usaha?: string;
  jumlah_karyawan?: string;
}

// ============== LOWONGAN ==============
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
  status: StatusLowongan;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
  perusahaan?: {
    id: number;
    nama: string;
    logo?: string;
    email: string;
  };
  jumlah_pelamar?: number;
}

// Untuk membuat/mengupdate lowongan
export interface CreateLowonganData {
  judul: string;
  deskripsi: string;
  persyaratan?: string;
  lokasi?: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  tipe_pekerjaan: TipePekerjaan;
  tanggal_berakhir?: string;
}

// Filter lowongan
export interface LowonganFilter {
  search?: string;
  tipe_pekerjaan?: TipePekerjaan;
  lokasi?: string;
  gaji_min?: number;
  gaji_max?: number;
  perusahaan_id?: number;
  status?: StatusLowongan;
  page?: number;
  limit?: number;
}

// ============== LAMARAN ==============
export interface Lamaran {
  id: number;
  pengguna_id: number;
  lowongan_id: number;
  status: StatusLamaran;
  resume_url?: string;
  catatan?: string;
  catatan_perusahaan?: string;
  tanggal_lamar: string;
  diperbarui_pada: string;
  lowongan?: Lowongan;
  pengguna?: Omit<Pengguna, "password">;
}

// Untuk melamar pekerjaan
export interface CreateLamaranData {
  lowongan_id: number;
  resume_url?: string;
  catatan?: string;
}

// Update status lamaran (untuk perusahaan)
export interface UpdateLamaranStatusData {
  status: StatusLamaran;
  catatan_perusahaan?: string;
}

// ============== BOOKMARK / TERSIMPAN ==============
export interface Bookmark {
  id: number;
  pengguna_id: number;
  lowongan_id: number;
  created_at: string;
  lowongan?: Lowongan;
}

// ============== RIWAYAT STATUS PERUSAHAAN ==============
export interface RiwayatStatusPerusahaan {
  id: number;
  perusahaan_id: number;
  status_sebelumnya: StatusPerusahaan;
  status_baru: StatusPerusahaan;
  catatan?: string;
  diubah_oleh: number; // ID admin yang mengubah
  diubah_oleh_nama?: string;
  created_at: string;
}

// ============== NOTIFIKASI ==============
export interface Notifikasi {
  id: number;
  pengguna_id: number;
  judul: string;
  pesan: string;
  tipe: TipeNotifikasi;
  status: StatusNotifikasi;
  link?: string;
  created_at: string;
  dibaca_pada?: string;
}

// ============== DASHBOARD STATISTIK ==============
export interface DashboardStats {
  // Untuk alumni/siswa
  totalLamaran: number;
  diterima: number;
  diproses: number;
  ditinjau: number;
  ditolak: number;
  bookmarks: number;

  // Untuk perusahaan
  totalLowongan: number;
  lowonganAktif: number;
  totalPelamar: number;
  pelamarBaru: number;

  // Untuk admin
  totalPengguna: number;
  totalPerusahaan: number;
  totalAdmin: number;
  totalSiswa: number;
  totalAlumni: number;
  perusahaanPending: number;
  lowonganExpired: number;
}

// Statistik per bulan
export interface MonthlyStat {
  bulan: string;
  tahun: number;
  jumlah: number;
}

// ============== API RESPONSE ==============
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============== AUTH CONTEXT ==============
export interface AuthContextType {
  user: Pengguna | null;
  perusahaan: Perusahaan | null;
  isLoading: boolean;
  login: (
    email: string,
    password: string,
    role: "pengguna" | "perusahaan",
  ) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  registerPerusahaan: (data: RegisterPerusahaanData) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (data: UpdateProfileData) => Promise<boolean>;
  updatePerusahaan: (data: UpdatePerusahaanData) => Promise<boolean>;
}

// ============== FILTERS & PAGINATION ==============
export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ============== FORM TYPES ==============
export interface LoginFormValues {
  email: string;
  password: string;
  role: "pengguna" | "perusahaan";
}

export interface RegisterFormValues extends RegisterData {
  confirmPassword: string;
}

export interface RegisterPerusahaanFormValues extends RegisterPerusahaanData {
  confirmPassword: string;
}

export interface LowonganFormValues extends CreateLowonganData {
  id?: number;
}

export interface LamaranFormValues {
  resume_url?: string;
  catatan?: string;
}

// ============== CHART / GRAFIK ==============
export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface LineChartData {
  date: string;
  count: number;
}

// ============== EXPORT ==============
export interface ExportOptions {
  format: "csv" | "excel" | "pdf";
  startDate?: string;
  endDate?: string;
  columns?: string[];
}

// ============== UPLOAD ==============
export interface UploadResponse {
  success: boolean;
  url?: string;
  error?: string;
}

// ============== IMPORT ==============
export interface ImportPreviewData {
  nisn: string;
  nama: string;
  email: string;
  peran: PeranPengguna;
  telepon?: string;
  angkatan?: number;
  jurusan?: string;
  status_saat_ini?: StatusPekerjaan;
}

export interface ImportResult {
  status: "pending" | "success" | "error";
  data?: ImportPreviewData;
  error?: string;
}

export interface ImportSummary {
  total: number;
  success: number;
  failed: number;
  failedRows: Array<{
    row: number;
    nisn: string;
    email: string;
    error: string;
  }>;
}

// ============== SIDEBAR MENU ==============
export interface MenuItem {
  title: string;
  icon: React.ElementType;
  href: string;
  badge?: string;
  roles?: PeranPengguna[];
  subMenus?: MenuItem[];
}

// ============== THEME ==============
export type Theme = "light" | "dark" | "system";

export interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
