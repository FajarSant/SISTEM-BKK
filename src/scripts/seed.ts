// src/scripts/seed.ts
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Environment variables tidak lengkap!');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Utility functions
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const log = {
  info: (msg: string) => console.log(`ℹ️ ${msg}`),
  success: (msg: string) => console.log(`✅ ${msg}`),
  error: (msg: string) => console.log(`❌ ${msg}`),
  warn: (msg: string) => console.log(`⚠️ ${msg}`),
  progress: (msg: string) => console.log(`🔄 ${msg}`),
  title: (msg: string) => console.log(`\n📌 ${msg}`)
};

async function clearTable(tableName: string) {
  try {
    const { error } = await supabase.from(tableName).delete().neq('id', 0);
    if (error && !error.message.includes('does not exist')) {
      log.warn(`Gagal membersihkan ${tableName}: ${error.message}`);
    } else {
      log.info(`Membersihkan tabel ${tableName}`);
    }
  } catch (error) {
    // Abaikan error
  }
}

async function seed() {
  console.log('\n🚀 ========== MULAI SEEDING DATABASE ==========\n');

  try {
    // Test koneksi
    const { error: testError } = await supabase.from('pengguna').select('count', { count: 'exact', head: true });
    if (testError) {
      log.error(`Tidak dapat terhubung ke Supabase: ${testError.message}`);
      log.info('\nPastikan migration sudah dijalankan di Supabase SQL Editor!');
      process.exit(1);
    }

    log.success('Koneksi ke Supabase berhasil');

    // ============================================
    // 1. SEED PERUSAHAAN
    // ============================================
    log.title('[1/8] Seeding Perusahaan');
    await clearTable('perusahaan');

    const perusahaanData = [
      {
        nama: 'PT Teknologi Nusantara',
        logo: 'https://logo.clearbit.com/teknusa.co.id',
        alamat: 'Jl. Sudirman No. 123, Jakarta Selatan, DKI Jakarta',
        email: 'hrd@teknusa.co.id',
        telepon: '021-1234567',
        website: 'https://teknusa.co.id',
        deskripsi: 'Perusahaan teknologi terkemuka di Indonesia yang fokus pada pengembangan perangkat lunak dan solusi digital.'
      },
      {
        nama: 'Gojek Indonesia',
        logo: 'https://logo.clearbit.com/gojek.com',
        alamat: 'Gojek Tower, Jl. TB Simatupang Kav. 89, Jakarta Selatan',
        email: 'career@gojek.com',
        telepon: '021-1238888',
        website: 'https://gojek.com',
        deskripsi: 'Decacorn teknologi Indonesia, penyedia layanan on-demand terbesar.'
      },
      {
        nama: 'Tokopedia',
        logo: 'https://logo.clearbit.com/tokopedia.com',
        alamat: 'Tokopedia Tower, Jl. Jend. Sudirman Kav. 52-53, Jakarta',
        email: 'recruit@tokopedia.com',
        telepon: '021-5556789',
        website: 'https://tokopedia.com',
        deskripsi: 'Platform e-commerce terbesar di Indonesia dengan jutaan pengguna aktif.'
      },
      {
        nama: 'PT Astra Otomotif',
        logo: 'https://logo.clearbit.com/astra.co.id',
        alamat: 'Jl. Gaya Motor Raya No. 8, Jakarta Utara',
        email: 'recruitment@astra.co.id',
        telepon: '021-8889999',
        website: 'https://astra.co.id',
        deskripsi: 'Perusahaan otomotif terkemuka di Indonesia dengan jaringan bengkel tersebar luas.'
      },
      {
        nama: 'Creative Hub Indonesia',
        logo: 'https://logo.clearbit.com/creativehub.id',
        alamat: 'Jl. Braga No. 45, Bandung, Jawa Barat',
        email: 'jobs@creativehub.id',
        telepon: '022-7654321',
        website: 'https://creativehub.id',
        deskripsi: 'Agensi kreatif yang berfokus pada desain grafis, branding, dan pemasaran digital.'
      },
      {
        nama: 'PT Bank Digital Indonesia',
        logo: null,
        alamat: 'Jl. Gatot Subroto No. 50, Jakarta Pusat',
        email: 'karir@bankdigital.id',
        telepon: '021-5551234',
        website: 'https://bankdigital.id',
        deskripsi: 'Bank digital terdepan dengan layanan finansial modern dan inovatif.'
      },
      {
        nama: 'StartUp Edukasi Nusantara',
        logo: null,
        alamat: 'Jl. Pahlawan No. 12, Yogyakarta',
        email: 'hr@edunusa.id',
        telepon: '0274-123456',
        website: 'https://edunusa.id',
        deskripsi: 'Platform edukasi online untuk siswa SMK dengan metode belajar interaktif.'
      },
      {
        nama: 'PT Shopee Indonesia',
        logo: 'https://logo.clearbit.com/shopee.co.id',
        alamat: 'Gedung Bapindo, Jl. Jend. Sudirman Kav. 54-55, Jakarta',
        email: 'recruitment@shopee.co.id',
        telepon: '021-7778889',
        website: 'https://shopee.co.id',
        deskripsi: 'Platform e-commerce terkemuka di Asia Tenggara.'
      }
    ];

    const { data: perusahaan, error: perusahaanError } = await supabase
      .from('perusahaan')
      .insert(perusahaanData)
      .select();

    if (perusahaanError) throw perusahaanError;
    log.success(`${perusahaan?.length || 0} perusahaan berhasil ditambahkan`);

    // ============================================
    // 2. SEED PENGGUNA
    // ============================================
    log.title('[2/8] Seeding Pengguna');
    await clearTable('pengguna');

    const penggunaData = [
      // Admin
      {
        nisn: '1111111111',
        nama: 'Administrator BKK',
        email: 'admin@bkk.sch.id',
        peran: 'admin',
        telepon: '081234567890',
        alamat: 'Jl. Pendidikan No. 1, Jakarta',
        bio: 'Admin utama BKK SMK',
        password: 'admin123'
      },
      // Siswa
      {
        nisn: '1234567890',
        nama: 'Ahmad Fauzi',
        email: 'ahmad.fauzi@student.com',
        peran: 'siswa',
        telepon: '081234567891',
        alamat: 'Jl. Merdeka No. 10, Jakarta',
        bio: 'Siswa RPL, tertarik pada web development',
        tanggal_lahir: '2007-05-15',
        jenis_kelamin: 'L',
        angkatan: 2025,
        jurusan: 'RPL',
        status_saat_ini: 'SEKOLAH',
        password: 'siswa123'
      },
      {
        nisn: '1234567891',
        nama: 'Siti Aisyah',
        email: 'siti.aisyah@student.com',
        peran: 'siswa',
        telepon: '081234567892',
        alamat: 'Jl. Sudirman No. 15, Bandung',
        bio: 'Siswa TKJ, hobi networking',
        tanggal_lahir: '2007-08-22',
        jenis_kelamin: 'P',
        angkatan: 2025,
        jurusan: 'TKJ',
        status_saat_ini: 'SEKOLAH',
        password: 'siswa123'
      },
      {
        nisn: '1234567892',
        nama: 'Budi Santoso',
        email: 'budi.santoso@student.com',
        peran: 'siswa',
        telepon: '081234567893',
        alamat: 'Jl. Diponegoro No. 5, Surabaya',
        bio: 'Siswa MM, suka desain grafis',
        tanggal_lahir: '2007-03-10',
        jenis_kelamin: 'L',
        angkatan: 2025,
        jurusan: 'MM',
        status_saat_ini: 'SEKOLAH',
        password: 'siswa123'
      },
      {
        nisn: '1234567893',
        nama: 'Diana Kartika',
        email: 'diana.kartika@student.com',
        peran: 'siswa',
        telepon: '081234567894',
        alamat: 'Jl. Thamrin No. 8, Medan',
        bio: 'Siswa RPL, target jadi fullstack developer',
        tanggal_lahir: '2007-11-30',
        jenis_kelamin: 'P',
        angkatan: 2025,
        jurusan: 'RPL',
        status_saat_ini: 'SEKOLAH',
        password: 'siswa123'
      },
      // Alumni Bekerja
      {
        nisn: '2022123456',
        nama: 'Rini Wulandari',
        email: 'rini.wulandari@alumni.com',
        peran: 'alumni',
        telepon: '081234567895',
        alamat: 'Jl. Gatot Subroto No. 12, Jakarta',
        bio: 'Web Developer dengan pengalaman 2 tahun',
        tanggal_lahir: '2004-05-20',
        jenis_kelamin: 'P',
        angkatan: 2022,
        jurusan: 'RPL',
        status_saat_ini: 'BEKERJA',
        password: 'alumni123'
      },
      {
        nisn: '2022123457',
        nama: 'Joko Susilo',
        email: 'joko.susilo@alumni.com',
        peran: 'alumni',
        telepon: '081234567896',
        alamat: 'Jl. Pemuda No. 20, Surabaya',
        bio: 'Network Engineer bersertifikasi CCNA',
        tanggal_lahir: '2004-08-14',
        jenis_kelamin: 'L',
        angkatan: 2022,
        jurusan: 'TKJ',
        status_saat_ini: 'BEKERJA',
        password: 'alumni123'
      },
      // Alumni Kuliah
      {
        nisn: '2023123456',
        nama: 'Agus Salim',
        email: 'agus.salim@alumni.com',
        peran: 'alumni',
        telepon: '081234567897',
        alamat: 'Jl. Pendidikan No. 25, Jakarta',
        bio: 'Mahasiswa Teknik Informatika',
        tanggal_lahir: '2005-02-10',
        jenis_kelamin: 'L',
        angkatan: 2023,
        jurusan: 'RPL',
        status_saat_ini: 'KULIAH',
        password: 'alumni123'
      },
      {
        nisn: '2023123457',
        nama: 'Nina Herlina',
        email: 'nina.herlina@alumni.com',
        peran: 'alumni',
        telepon: '081234567898',
        alamat: 'Jl. Ilmu No. 8, Yogyakarta',
        bio: 'Mahasiswa Teknik Informatika UGM',
        tanggal_lahir: '2005-09-25',
        jenis_kelamin: 'P',
        angkatan: 2023,
        jurusan: 'RPL',
        status_saat_ini: 'KULIAH',
        password: 'alumni123'
      },
      // Alumni Menganggur
      {
        nisn: '2024123456',
        nama: 'Toni Wijaya',
        email: 'toni.wijaya@alumni.com',
        peran: 'alumni',
        telepon: '081234567900',
        alamat: 'Jl. Harapan No. 15, Jakarta',
        bio: 'Fresh graduate RPL, mencari kerja',
        tanggal_lahir: '2006-07-19',
        jenis_kelamin: 'L',
        angkatan: 2024,
        jurusan: 'RPL',
        status_saat_ini: 'MENGANGGUR',
        password: 'alumni123'
      },
      {
        nisn: '2024123457',
        nama: 'Lina Marlina',
        email: 'lina.marlina@alumni.com',
        peran: 'alumni',
        telepon: '081234567901',
        alamat: 'Jl. Cendekia No. 7, Surabaya',
        bio: 'Lulusan TKJ, siap bekerja',
        tanggal_lahir: '2006-11-12',
        jenis_kelamin: 'P',
        angkatan: 2024,
        jurusan: 'TKJ',
        status_saat_ini: 'MENGANGGUR',
        password: 'alumni123'
      }
    ];

    const insertedUsers = [];

    for (const user of penggunaData) {
      const { password, ...userData } = user;

      const { data: newUser, error: insertError } = await supabase
        .from('pengguna')
        .insert([{ 
          ...userData, 
          is_active: true,
          kata_sandi: 'temporary_password'
        }])
        .select()
        .single();

      if (insertError) {
        log.error(`Gagal insert user ${user.nisn}: ${insertError.message}`);
        continue;
      }

      // Set password menggunakan fungsi set_password
      const { error: pwdError } = await supabase.rpc('set_password', {
        p_nisn: user.nisn,
        p_password: password
      });

      if (pwdError) {
        log.warn(`Gagal set password untuk ${user.nisn}: ${pwdError.message}`);
      } else {
        log.success(`Password berhasil diset untuk ${user.nisn}`);
      }

      insertedUsers.push(newUser);
      log.progress(`User ${user.nama} (${user.nisn}) berhasil ditambahkan`);
      await sleep(50);
    }

    log.success(`${insertedUsers.length} pengguna berhasil ditambahkan`);

    // ============================================
    // 3. SEED LOWONGAN
    // ============================================
    log.title('[3/8] Seeding Lowongan');
    await clearTable('lowongan');

    const lowonganData = [
      {
        perusahaan_id: perusahaan[0].id,
        judul: 'Frontend Developer',
        deskripsi: 'Mencari Frontend Developer yang berpengalaman dengan React.js dan Next.js. Fresh graduate dipersilakan.',
        persyaratan: 'Minimal pengalaman 1 tahun\nMenguasai React.js/Next.js\nMemahami HTML, CSS, JavaScript\nBekerja dalam tim',
        lokasi: 'Jakarta Selatan (Hybrid)',
        gaji_minimal: 5000000,
        gaji_maksimal: 9000000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[0].id,
        judul: 'Backend Developer Trainee',
        deskripsi: 'Program pelatihan untuk backend developer junior. Belajar sambil kerja.',
        persyaratan: 'Lulusan SMK RPL/TKJ\nMemahami dasar-dasar pemrograman\nMau belajar hal baru',
        lokasi: 'Jakarta Selatan (Remote)',
        gaji_minimal: 2500000,
        gaji_maksimal: 3500000,
        tipe_pekerjaan: 'MAGANG',
        tanggal_berakhir: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[1].id,
        judul: 'Software Engineer',
        deskripsi: 'Bergabung dengan tim engineering Gojek. Minimal pengalaman 1 tahun.',
        persyaratan: 'Lulusan SMK RPL\nMenguasai minimal 1 bahasa pemrograman\nMemahami Git\nEager to learn',
        lokasi: 'Jakarta Selatan',
        gaji_minimal: 8000000,
        gaji_maksimal: 15000000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[1].id,
        judul: 'Data Analyst Intern',
        deskripsi: 'Magang untuk data analyst pemula di Gojek.',
        persyaratan: 'Mengenal Excel/Google Sheets\nMemahami basic SQL\nTeliti dan analitis',
        lokasi: 'Jakarta Selatan',
        gaji_minimal: 3000000,
        gaji_maksimal: 4000000,
        tipe_pekerjaan: 'MAGANG',
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[2].id,
        judul: 'Product Manager',
        deskripsi: 'Product Manager untuk e-commerce terbesar. Memahami agile methodology.',
        persyaratan: 'Pengalaman 2 tahun sebagai PM\nMemahami agile methodology\nKemampuan analisis yang baik',
        lokasi: 'Jakarta Selatan',
        gaji_minimal: 10000000,
        gaji_maksimal: 20000000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[3].id,
        judul: 'Teknisi Otomotif',
        deskripsi: 'Dicari teknisi otomotif untuk bengkel resmi Astra.',
        persyaratan: 'Lulusan SMK Otomotif\nMemahami mesin kendaraan\nTeliti dan bertanggung jawab',
        lokasi: 'Jakarta Utara',
        gaji_minimal: 4000000,
        gaji_maksimal: 5500000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[4].id,
        judul: 'Graphic Designer',
        deskripsi: 'Dicari Graphic Designer kreatif untuk tim marketing. Portfolio required.',
        persyaratan: 'Menguasai Adobe Photoshop & Illustrator\nMemiliki portfolio desain\nKreatif dan teliti',
        lokasi: 'Bandung',
        gaji_minimal: 4000000,
        gaji_maksimal: 6000000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[4].id,
        judul: 'Content Creator Intern',
        deskripsi: 'Magang untuk membuat konten kreatif untuk media sosial.',
        persyaratan: 'Aktif di media sosial\nBisa menulis dengan baik\nKreatif dan update trend',
        lokasi: 'Bandung (Remote)',
        gaji_minimal: 1500000,
        gaji_maksimal: 2000000,
        tipe_pekerjaan: 'MAGANG',
        tanggal_berakhir: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[5].id,
        judul: 'IT Support Staff',
        deskripsi: 'IT Support untuk bank digital terkemuka. Pelatihan akan diberikan.',
        persyaratan: 'Lulusan TKJ/RPL\nMemahami hardware komputer\nService oriented',
        lokasi: 'Jakarta Pusat',
        gaji_minimal: 4500000,
        gaji_maksimal: 6000000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      {
        perusahaan_id: perusahaan[6].id,
        judul: 'Junior Web Developer',
        deskripsi: 'Mencari junior web developer untuk mengembangkan platform edukasi online.',
        persyaratan: 'Menguasai HTML, CSS, JavaScript\nMengenal framework (React/Vue)\nFresh graduate dipersilakan',
        lokasi: 'Yogyakarta',
        gaji_minimal: 3500000,
        gaji_maksimal: 5000000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        is_active: true
      },
      // Lowongan tambahan dengan tanggal expired
      {
        perusahaan_id: perusahaan[7].id,
        judul: 'Customer Service',
        deskripsi: 'Customer Service untuk platform e-commerce. Menangani keluhan dan pertanyaan pelanggan.',
        persyaratan: 'Komunikasi yang baik\nSabat dan teliti\nBisa bekerja shift',
        lokasi: 'Jakarta',
        gaji_minimal: 4000000,
        gaji_maksimal: 5500000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // sudah expired
        is_active: true
      },
      {
        perusahaan_id: perusahaan[2].id,
        judul: 'UI/UX Designer',
        deskripsi: 'Mencari UI/UX Designer untuk mendesain tampilan aplikasi yang menarik.',
        persyaratan: 'Menguasai Figma/Adobe XD\nMemiliki portfolio desain\nKreatif dan inovatif',
        lokasi: 'Jakarta Selatan',
        gaji_minimal: 6000000,
        gaji_maksimal: 9000000,
        tipe_pekerjaan: 'FULLTIME',
        tanggal_berakhir: null, // tidak ada batas waktu
        is_active: true
      }
    ];

    const { data: lowongan, error: lowonganError } = await supabase
      .from('lowongan')
      .insert(lowonganData)
      .select();

    if (lowonganError) throw lowonganError;
    log.success(`${lowongan?.length || 0} lowongan berhasil ditambahkan`);

    // ============================================
    // 4. SEED LAMARAN
    // ============================================
    log.title('[4/8] Seeding Lamaran');
    await clearTable('lamaran');

    const { data: pelamar } = await supabase
      .from('pengguna')
      .select('id')
      .in('peran', ['siswa', 'alumni']);

    const { data: jobs } = await supabase.from('lowongan').select('id');

    if (pelamar && pelamar.length > 0 && jobs && jobs.length > 0) {
      const lamaranData = [];
      const statusList = ['DIPROSES', 'DITINJAU', 'DITERIMA', 'DITOLAK'];

      for (let i = 0; i < Math.min(pelamar.length, 10); i++) {
        const jumlahLamaran = Math.floor(Math.random() * 2) + 1;

        for (let j = 0; j < jumlahLamaran && j < jobs.length; j++) {
          lamaranData.push({
            pengguna_id: pelamar[i].id,
            lowongan_id: jobs[(i + j) % jobs.length].id,
            status: statusList[Math.floor(Math.random() * statusList.length)],
            resume_url: `https://storage.bkk.com/resume/${pelamar[i].id}.pdf`,
            catatan: 'Saya sangat tertarik dengan posisi ini karena sesuai dengan latar belakang pendidikan saya.'
          });
        }
      }

      // Hapus duplikasi
      const uniqueLamaran = lamaranData.filter((item, index, self) =>
        index === self.findIndex((t) =>
          t.pengguna_id === item.pengguna_id && t.lowongan_id === item.lowongan_id
        )
      );

      if (uniqueLamaran.length > 0) {
        const { error: lamaranError } = await supabase
          .from('lamaran')
          .insert(uniqueLamaran);

        if (lamaranError) {
          log.warn(`Gagal insert lamaran: ${lamaranError.message}`);
        } else {
          log.success(`${uniqueLamaran.length} lamaran berhasil ditambahkan`);
        }
      }
    }

    // ============================================
    // 5. SEED BOOKMARK
    // ============================================
    log.title('[5/8] Seeding Bookmark');
    await clearTable('bookmark');

    if (pelamar && pelamar.length > 0 && jobs && jobs.length > 0) {
      const bookmarkData = [];

      for (let i = 0; i < Math.min(10, pelamar.length); i++) {
        bookmarkData.push({
          pengguna_id: pelamar[i % pelamar.length].id,
          lowongan_id: jobs[(i + 3) % jobs.length].id
        });
      }

      // Hapus duplikasi
      const uniqueBookmark = bookmarkData.filter((item, index, self) =>
        index === self.findIndex((t) =>
          t.pengguna_id === item.pengguna_id && t.lowongan_id === item.lowongan_id
        )
      );

      if (uniqueBookmark.length > 0) {
        const { error: bookmarkError } = await supabase
          .from('bookmark')
          .insert(uniqueBookmark);

        if (bookmarkError) {
          log.warn(`Gagal insert bookmark: ${bookmarkError.message}`);
        } else {
          log.success(`${uniqueBookmark.length} bookmark berhasil ditambahkan`);
        }
      }
    }

    // ============================================
    // 6. SEED RIWAYAT STATUS
    // ============================================
    log.title('[6/8] Seeding Riwayat Status');
    await clearTable('riwayat_status');

    const { data: alumni } = await supabase
      .from('pengguna')
      .select('id, status_saat_ini, angkatan, jurusan')
      .eq('peran', 'alumni');

    if (alumni && alumni.length > 0) {
      const riwayatData = [];

      for (const alumnus of alumni) {
        const tanggalLulus = `${alumnus.angkatan}-06-15`;
        
        // Status lulus
        riwayatData.push({
          pengguna_id: alumnus.id,
          status_lama: 'SEKOLAH',
          status_baru: 'MENGANGGUR',
          keterangan: `Lulus dari SMK jurusan ${alumnus.jurusan} angkatan ${alumnus.angkatan}`,
          tanggal_mulai: tanggalLulus
        });

        // Status terbaru
        if (alumnus.status_saat_ini === 'BEKERJA') {
          const tanggalKerja = `${alumnus.angkatan + 1}-01-15`;
          riwayatData.push({
            pengguna_id: alumnus.id,
            status_lama: 'MENGANGGUR',
            status_baru: 'BEKERJA',
            keterangan: 'Berhasil mendapatkan pekerjaan',
            nama_perusahaan: perusahaan[Math.floor(Math.random() * perusahaan.length)].nama,
            posisi: ['Web Developer', 'Software Engineer', 'IT Support'][Math.floor(Math.random() * 3)],
            tanggal_mulai_kerja: tanggalKerja,
            tanggal_mulai: tanggalKerja
          });
        } else if (alumnus.status_saat_ini === 'KULIAH') {
          const tanggalKuliah = `${alumnus.angkatan + 1}-08-01`;
          riwayatData.push({
            pengguna_id: alumnus.id,
            status_lama: 'MENGANGGUR',
            status_baru: 'KULIAH',
            keterangan: 'Melanjutkan pendidikan ke S1',
            nama_universitas: ['Universitas Gadjah Mada', 'Institut Teknologi Bandung', 'Universitas Indonesia'][Math.floor(Math.random() * 3)],
            jurusan_kuliah: 'Teknik Informatika',
            semester: 1,
            tanggal_mulai: tanggalKuliah
          });
        }
      }

      if (riwayatData.length > 0) {
        let successCount = 0;
        for (const data of riwayatData) {
          const { error: riwayatError } = await supabase
            .from('riwayat_status')
            .insert(data);
          
          if (riwayatError) {
            log.warn(`Gagal insert: ${riwayatError.message}`);
          } else {
            successCount++;
          }
          await sleep(30);
        }
        log.success(`${successCount} riwayat status berhasil ditambahkan`);
      }
    }

    // ============================================
    // 7. SEED PENCARIAN KERJA
    // ============================================
    log.title('[7/8] Seeding Pencarian Kerja');
    await clearTable('pencarian_kerja');

    const { data: alumniMenganggur } = await supabase
      .from('pengguna')
      .select('id')
      .eq('peran', 'alumni')
      .eq('status_saat_ini', 'MENGANGGUR');

    if (alumniMenganggur && alumniMenganggur.length > 0) {
      const pencarianData = alumniMenganggur.map((alumni) => ({
        pengguna_id: alumni.id,
        status_pencarian: 'AKTIF',
        posisi_dicari: ['Web Developer', 'IT Support', 'Network Engineer'],
        lokasi_dicari: ['Jakarta', 'Bandung', 'Surabaya'],
        gaji_harapan_min: 3500000,
        gaji_harapan_max: 6000000,
        tipe_pekerjaan_dicari: ['FULLTIME', 'MAGANG'],
        metode_pencarian: ['BKK', 'Website Perusahaan', 'Job Fair'],
        kesulitan: 'Kurang pengalaman',
        terdaftar_di_bkk: true,
        pernah_direkomendasikan: false
      }));

      if (pencarianData.length > 0) {
        const { error: pencarianError } = await supabase
          .from('pencarian_kerja')
          .insert(pencarianData);

        if (pencarianError) {
          log.warn(`Gagal insert pencarian kerja: ${pencarianError.message}`);
        } else {
          log.success(`${pencarianData.length} pencarian kerja berhasil ditambahkan`);
        }
      }
    }

    // ============================================
    // 8. SEED CHECKIN STATUS
    // ============================================
    log.title('[8/8] Seeding Checkin Status');
    await clearTable('checkin_status');

    const { data: allAlumni } = await supabase
      .from('pengguna')
      .select('id, status_saat_ini')
      .eq('peran', 'alumni');

    if (allAlumni && allAlumni.length > 0) {
      const checkinData = [];

      for (const alumnus of allAlumni) {
        const date = new Date();
        date.setMonth(date.getMonth() - Math.floor(Math.random() * 6));
        
        checkinData.push({
          pengguna_id: alumnus.id,
          status_checkin: alumnus.status_saat_ini,
          catatan: 'Update status berkala',
          lokasi: ['Jakarta', 'Bandung', 'Surabaya'][Math.floor(Math.random() * 3)],
          dibuat_pada: date.toISOString()
        });
      }

      if (checkinData.length > 0) {
        const { error: checkinError } = await supabase
          .from('checkin_status')
          .insert(checkinData);

        if (checkinError) {
          log.warn(`Gagal insert checkin status: ${checkinError.message}`);
        } else {
          log.success(`${checkinData.length} checkin status berhasil ditambahkan`);
        }
      }
    }

    // ============================================
    // SUMMARY
    // ============================================
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('✨ SEEDING DATABASE SELESAI! ✨');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('\n📊 Ringkasan Data:');
    console.log(`  • Perusahaan: ${perusahaan?.length}`);
    console.log(`  • Pengguna: ${insertedUsers.length}`);
    console.log(`  • Lowongan: ${lowongan?.length}`);

    console.log('\n🔑 Kredensial Login:');
    console.log('  ┌─────────────────────────────────────────────────────┐');
    console.log('  │ ADMIN                                               │');
    console.log('  │   NISN: 1111111111                                  │');
    console.log('  │   Password: admin123                                │');
    console.log('  ├─────────────────────────────────────────────────────┤');
    console.log('  │ SISWA (Password: siswa123)                          │');
    console.log('  │   1234567890 - Ahmad Fauzi (RPL)                    │');
    console.log('  │   1234567891 - Siti Aisyah (TKJ)                    │');
    console.log('  │   1234567892 - Budi Santoso (MM)                    │');
    console.log('  │   1234567893 - Diana Kartika (RPL)                  │');
    console.log('  ├─────────────────────────────────────────────────────┤');
    console.log('  │ ALUMNI (Password: alumni123)                        │');
    console.log("  ├─────────────────────────────────────────────────────┤");
    console.log("  │ STUDENTS (Password: siswa123):                      │");
    console.log("  │   1234567890 - Ahmad Fauzi (RPL)                    │");
    console.log("  │   1234567891 - Siti Aisyah (TKJ)                    │");
    console.log("  │   1234567892 - Budi Santoso (MM)                    │");
    console.log("  │   1234567893 - Diana Kartika (RPL)                  │");
    console.log("  ├─────────────────────────────────────────────────────┤");
    console.log("  │ ALUMNI (Password: alumni123):                       │");
    console.log("  │   Working: 2022123456 (Rini), 2022123457 (Joko)│");
    console.log("  │   College: 2023123456 (Agus), 2023123457 (Nina)│");
    console.log("  │   Unemployed: 2024123456 (Toni), 2024123457 (Lina)│");
    console.log("  └─────────────────────────────────────────────────┘");
    console.log("═══════════════════════════════════════════════════════════");
  } catch (error) {
    console.error("❌ Error during seeding:", error);
  }
}

// Run seed function
seed();
