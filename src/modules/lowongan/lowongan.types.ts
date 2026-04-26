// export type JenisPekerjaan = 'FULLTIME' | 'PARTTIME' | 'INTERNSHIP' | 'CONTRACT';

// export interface Lowongan {
//   id: string;
//   perusahaan_id: string;
//   judul: string;
//   deskripsi: string;
//   jenis: JenisPekerjaan;
//   lokasi: string;
//   gaji_min?: number;
//   gaji_max?: number;
//   tanggal_berakhir: string;
//   is_active: boolean;
//   created_at: string;
//   updated_at: string;
// }

// export interface LowonganWithPerusahaan extends Lowongan {
//   perusahaan: import('../perusahaan/perusahaan.types').Perusahaan;
// }


// export interface CreateLowonganDTO {
//   perusahaan_id: string;
//   judul: string;
//   deskripsi: string;
//   jenis: JenisPekerjaan;
//   lokasi: string;
//   gaji_min?: number;
//   gaji_max?: number;
//   tanggal_berakhir: string;
// }

// export interface UpdateLowonganDTO {
//   judul?: string;
//   deskripsi?: string;
//   jenis?: JenisPekerjaan;
//   lokasi?: string;
//   gaji_min?: number;
//   gaji_max?: number;
//   tanggal_berakhir?: string;
//   is_active?: boolean;
// }

// export interface LowonganFilter {
//   jenis?: JenisPekerjaan;
//   is_active?: boolean;
//   exclude_expired?: boolean;
// }
