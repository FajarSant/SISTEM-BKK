/**
 * Dummy data untuk loading state - sesuai dengan schema database
 * Data ini digunakan sebagai preview saat page sedang loading
 */

// Dummy Perusahaan data
export const dummyPerusahaan = [
  {
    id: '1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p',
    nama: 'PT. Teknologi Indonesia',
    deskripsi: 'Perusahaan teknologi terkemuka di Indonesia',
    alamat: 'Jakarta, Indonesia',
    website: 'https://teknologi-indonesia.com',
    logo_url: 'https://via.placeholder.com/100',
    email_kontak: 'hr@teknologi-indonesia.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q',
    nama: 'PT. Digital Solutions',
    deskripsi: 'Solusi digital untuk transformasi bisnis',
    alamat: 'Surabaya, Indonesia',
    website: 'https://digital-solutions.com',
    logo_url: 'https://via.placeholder.com/100',
    email_kontak: 'hr@digital-solutions.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r',
    nama: 'PT. Creative Studio',
    deskripsi: 'Studio kreatif untuk desain dan branding',
    alamat: 'Bandung, Indonesia',
    website: 'https://creative-studio.com',
    logo_url: 'https://via.placeholder.com/100',
    email_kontak: 'hr@creative-studio.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

// Dummy Lowongan data
export const dummyLowongan = [
  {
    id: '4d5e6f7g-8h9i-0j1k-2l3m-4n5o6p7q8r9s',
    perusahaan_id: '1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p',
    judul: 'Senior Web Developer',
    deskripsi:
      'Kami mencari Senior Web Developer berpengalaman untuk bergabung dengan tim kami. Pengalaman minimal 5 tahun di industri web development.',
    jenis: 'FULLTIME',
    lokasi: 'Jakarta, Indonesia',
    gaji_min: 15000000,
    gaji_max: 25000000,
    tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    perusahaan: dummyPerusahaan[0],
  },
  {
    id: '5e6f7g8h-9i0j-1k2l-3m4n-5o6p7q8r9s0t',
    perusahaan_id: '2b3c4d5e-6f7g-8h9i-0j1k-2l3m4n5o6p7q',
    judul: 'Frontend Engineer',
    deskripsi:
      'Bergabunglah dengan tim frontend kami untuk mengembangkan aplikasi web modern. Familiar dengan React dan TypeScript adalah plus.',
    jenis: 'FULLTIME',
    lokasi: 'Surabaya, Indonesia',
    gaji_min: 12000000,
    gaji_max: 18000000,
    tanggal_berakhir: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    perusahaan: dummyPerusahaan[1],
  },
  {
    id: '6f7g8h9i-0j1k-2l3m-4n5o-6p7q8r9s0t1u',
    perusahaan_id: '3c4d5e6f-7g8h-9i0j-1k2l-3m4n5o6p7q8r',
    judul: 'UI/UX Designer',
    deskripsi:
      'Desainer UI/UX untuk menciptakan pengalaman pengguna yang luar biasa. Portfolio dan karya kreatif sangat dihargai.',
    jenis: 'PARTTIME',
    lokasi: 'Bandung, Indonesia',
    gaji_min: 8000000,
    gaji_max: 12000000,
    tanggal_berakhir: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    perusahaan: dummyPerusahaan[2],
  },
];

// Dummy Pengguna data
export const dummyPengguna = [
  {
    id: '7g8h9i0j-1k2l-3m4n-5o6p-7q8r9s0t1u2v',
    auth_id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    email: 'alumni1@smk.edu.id',
    nama_lengkap: 'Budi Santoso',
    peran: 'ALUMNI',
    telepon: '+62812345678',
    alamat: 'Jakarta, Indonesia',
    bio: 'Lulusan SMK tahun 2023, berpengalaman di web development',
    cv_url: 'https://example.com/cv/budi.pdf',
    foto_url: 'https://via.placeholder.com/150',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    auth_id: '9i0j1k2l-3m4n-5o6p-7q8r-9s0t1u2v3w4x',
    email: 'alumni2@smk.edu.id',
    nama_lengkap: 'Siti Nurhaliza',
    peran: 'ALUMNI',
    telepon: '+62812345679',
    alamat: 'Surabaya, Indonesia',
    bio: 'Lulusan SMK tahun 2022, ahli di bidang design grafis',
    cv_url: 'https://example.com/cv/siti.pdf',
    foto_url: 'https://via.placeholder.com/150',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

// Dummy Lamaran data
export const dummyLamaran = [
  {
    id: '9i0j1k2l-3m4n-5o6p-7q8r-9s0t1u2v3w4x',
    pengguna_id: '7g8h9i0j-1k2l-3m4n-5o6p-7q8r9s0t1u2v',
    lowongan_id: '4d5e6f7g-8h9i-0j1k-2l3m-4n5o6p7q8r9s',
    status: 'PENDING',
    catatan_pelamar: 'Saya sangat tertarik dengan posisi ini karena sesuai dengan skill saya',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '0j1k2l3m-4n5o-6p7q-8r9s-0t1u2v3w4x5y',
    pengguna_id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    lowongan_id: '5e6f7g8h-9i0j-1k2l-3m4n-5o6p7q8r9s0t',
    status: 'DITERIMA',
    catatan_pelamar: 'Terima kasih atas kesempatan ini',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

// Dummy Bookmark data
export const dummyBookmark = [
  {
    id: '1k2l3m4n-5o6p-7q8r-9s0t-1u2v3w4x5y6z',
    pengguna_id: '7g8h9i0j-1k2l-3m4n-5o6p-7q8r9s0t1u2v',
    lowongan_id: '5e6f7g8h-9i0j-1k2l-3m4n-5o6p7q8r9s0t',
    created_at: new Date().toISOString(),
  },
  {
    id: '2l3m4n5o-6p7q-8r9s-0t1u-2v3w4x5y6z7a',
    pengguna_id: '8h9i0j1k-2l3m-4n5o-6p7q-8r9s0t1u2v3w',
    lowongan_id: '6f7g8h9i-0j1k-2l3m-4n5o-6p7q8r9s0t1u',
    created_at: new Date().toISOString(),
  },
];

// Stats berdasarkan schema
export const dummyStats = {
  totalPekerja: 500,
  totalLowongan: 2450,
  totalAlumniTerserap: 12000,
  tingkatKepuasan: 98,
};
