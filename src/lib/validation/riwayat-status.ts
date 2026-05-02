import { z } from 'zod';

const statusPekerjaanEnum = z.enum(['mencari_kerja', 'bekerja', 'kuliah', 'wirausaha', 'tidak_bekerja']);

const baseRiwayatStatusSchema = {
  pengguna_id: z.string().uuid('ID pengguna tidak valid'),
  status_lama: statusPekerjaanEnum.optional().nullable(),
  status_baru: statusPekerjaanEnum,
  keterangan: z.string().max(1000, 'Keterangan maksimal 1000 karakter').optional().nullable(),
  tanggal_mulai: z.coerce.date().optional().default(() => new Date()),
  tanggal_selesai: z.coerce.date().optional().nullable(),
};

export const createRiwayatStatusSchema = z.object({
  ...baseRiwayatStatusSchema,
  
  // Validasi untuk status bekerja
  nama_perusahaan: z.string().max(255).optional().nullable(),
  posisi: z.string().max(255).optional().nullable(),
  tanggal_mulai_kerja: z.coerce.date().optional().nullable(),
  gaji_perkiraan: z.number().positive('Gaji harus positif').optional().nullable(),
  
  // Validasi untuk status kuliah
  nama_universitas: z.string().max(255).optional().nullable(),
  jurusan_kuliah: z.string().max(255).optional().nullable(),
  semester: z.number().min(1).max(14).optional().nullable(),
}).refine((data) => {
  if (data.status_baru === 'bekerja') {
    return data.nama_perusahaan && data.posisi;
  }
  return true;
}, {
  message: 'Untuk status bekerja, nama perusahaan dan posisi harus diisi',
  path: ['nama_perusahaan'],
}).refine((data) => {
  if (data.status_baru === 'kuliah') {
    return data.nama_universitas && data.jurusan_kuliah && data.semester;
  }
  return true;
}, {
  message: 'Untuk status kuliah, nama universitas, jurusan, dan semester harus diisi',
  path: ['nama_universitas'],
}).refine((data) => {
  if (data.tanggal_selesai && data.tanggal_mulai) {
    return new Date(data.tanggal_selesai) >= new Date(data.tanggal_mulai);
  }
  return true;
}, {
  message: 'Tanggal selesai harus setelah atau sama dengan tanggal mulai',
  path: ['tanggal_selesai'],
});

export const updateRiwayatStatusSchema = z.object({
  keterangan: z.string().max(1000).optional().nullable(),
  nama_perusahaan: z.string().max(255).optional().nullable(),
  posisi: z.string().max(255).optional().nullable(),
  tanggal_mulai_kerja: z.coerce.date().optional().nullable(),
  gaji_perkiraan: z.number().positive().optional().nullable(),
  nama_universitas: z.string().max(255).optional().nullable(),
  jurusan_kuliah: z.string().max(255).optional().nullable(),
  semester: z.number().min(1).max(14).optional().nullable(),
  tanggal_mulai: z.coerce.date().optional(),
  tanggal_selesai: z.coerce.date().optional().nullable(),
}).refine((data) => {
  if (data.tanggal_selesai && data.tanggal_mulai) {
    return new Date(data.tanggal_selesai) >= new Date(data.tanggal_mulai);
  }
  return true;
}, {
  message: 'Tanggal selesai harus setelah atau sama dengan tanggal mulai',
  path: ['tanggal_selesai'],
});