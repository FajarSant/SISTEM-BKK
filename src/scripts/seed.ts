import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;


const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function seed() {
  console.log('🚀 Starting seeding process...');

  try {
    // ============================================
    // 1. Seed Perusahaan
    // ============================================
    console.log('🏢 Seeding Perusahaan...');
    const { data: companies, error: companyError } = await supabase
      .from('perusahaan')
      .insert([
        {
          nama: 'PT Teknologi Nusantara',
          deskripsi: 'Perusahaan teknologi terkemuka di Indonesia fokus pada pengembangan perangkat lunak.',
          alamat: 'Jl. Sudirman No. 123, Jakarta Selatan',
          website: 'https://teknusa.co.id',
          email_kontak: 'hrd@teknusa.co.id',
          logo_url: 'https://logo.clearbit.com/teknusa.co.id'
        },
        {
          nama: 'Creative Hub Indonesia',
          deskripsi: 'Agensi kreatif yang berfokus pada desain grafis dan pemasaran digital.',
          alamat: 'Jl. Braga No. 45, Bandung',
          website: 'https://creativehub.id',
          email_kontak: 'jobs@creativehub.id',
          logo_url: 'https://logo.clearbit.com/creativehub.id'
        },
        {
          nama: 'Global Connect Net',
          deskripsi: 'Penyedia layanan infrastruktur jaringan dan keamanan siber.',
          alamat: 'Jl. Pemuda No. 88, Surabaya',
          website: 'https://globalconnect.net',
          email_kontak: 'recruitment@globalconnect.net',
          logo_url: 'https://logo.clearbit.com/globalconnect.net'
        },
        {
          nama: 'PT Bank Digital Indonesia',
          deskripsi: 'Bank digital terdepan dengan layanan finansial modern.',
          alamat: 'Jl. Gatot Subroto No. 50, Jakarta Pusat',
          website: 'https://bankdigital.id',
          email_kontak: 'karir@bankdigital.id'
        },
        {
          nama: 'StartUp Edukasi Nusantara',
          deskripsi: 'Platform edukasi online untuk siswa SMK.',
          alamat: 'Jl. Pahlawan No. 12, Yogyakarta',
          website: 'https://edunusa.id',
          email_kontak: 'hr@edunusa.id'
        },
        {
          nama: 'PT Astra Otomotif',
          deskripsi: 'Perusahaan otomotif terkemuka di Indonesia.',
          alamat: 'Jl. Gaya Motor Raya No. 8, Jakarta Utara',
          website: 'https://astra.co.id',
          email_kontak: 'recruitment@astra.co.id'
        },
        {
          nama: 'Gojek Indonesia',
          deskripsi: 'Decacorn teknologi Indonesia, penyedia layanan on-demand.',
          alamat: 'Gojek Tower, Jl. TB Simatupang Kav. 89, Jakarta Selatan',
          website: 'https://gojek.com',
          email_kontak: 'career@gojek.com'
        },
        {
          nama: 'Tokopedia',
          deskripsi: 'Platform e-commerce terbesar di Indonesia.',
          alamat: 'Tokopedia Tower, Jl. Jend. Sudirman Kav. 52-53, Jakarta',
          website: 'https://tokopedia.com',
          email_kontak: 'recruit@tokopedia.com'
        }
      ])
      .select();

    if (companyError) throw companyError;
    console.log(`✅ ${companies?.length || 0} Perusahaan seeded!`);

    // ============================================
    // 2. Seed Pengguna (Siswa, Alumni, Admin)
    // ============================================
    console.log('👥 Seeding Pengguna...');
    
    // Admin
    const { data: admins, error: adminError } = await supabase
      .from('pengguna')
      .insert([
        {
          auth_id: '00000000-0000-0000-0000-000000000001',
          email: 'admin@bkk.sch.id',
          nama_lengkap: 'Administrator BKK',
          peran: 'ADMIN',
          telepon: '081234567890',
          alamat: 'Jl. Pendidikan No. 1, Jakarta',
          bio: 'Admin utama BKK SMK',
          status_saat_ini: 'BEKERJA'
        }
      ])
      .select();

    if (adminError) throw adminError;

    // Siswa Aktif
    const { data: students, error: studentError } = await supabase
      .from('pengguna')
      .insert([
        {
          auth_id: '11111111-1111-1111-1111-111111111111',
          email: 'ahmad.fauzi@student.com',
          nama_lengkap: 'Ahmad Fauzi',
          peran: 'SISWA',
          telepon: '081234567891',
          alamat: 'Jl. Merdeka No. 10, Jakarta',
          bio: 'Siswa RPL, tertarik pada web development',
          angkatan: 2025,
          jurusan: 'RPL',
          cv_url: 'cv_ahmad.pdf',
          status_saat_ini: 'MASIH_SEKOLAH'
        },
        {
          auth_id: '22222222-2222-2222-2222-222222222222',
          email: 'siti.aisyah@student.com',
          nama_lengkap: 'Siti Aisyah',
          peran: 'SISWA',
          telepon: '081234567892',
          alamat: 'Jl. Sudirman No. 15, Bandung',
          bio: 'Siswa TKJ, hobi networking',
          angkatan: 2025,
          jurusan: 'TKJ',
          cv_url: 'cv_siti.pdf',
          status_saat_ini: 'MASIH_SEKOLAH'
        },
        {
          auth_id: '33333333-3333-3333-3333-333333333333',
          email: 'budi.santoso@student.com',
          nama_lengkap: 'Budi Santoso',
          peran: 'SISWA',
          telepon: '081234567893',
          alamat: 'Jl. Diponegoro No. 5, Surabaya',
          bio: 'Siswa MM, suka desain grafis',
          angkatan: 2025,
          jurusan: 'MM',
          cv_url: 'cv_budi.pdf',
          status_saat_ini: 'MASIH_SEKOLAH'
        },
        {
          auth_id: '44444444-4444-4444-4444-444444444444',
          email: 'diana.kartika@student.com',
          nama_lengkap: 'Diana Kartika',
          peran: 'SISWA',
          telepon: '081234567894',
          alamat: 'Jl. Thamrin No. 8, Medan',
          bio: 'Siswa RPL, target jadi fullstack developer',
          angkatan: 2025,
          jurusan: 'RPL',
          status_saat_ini: 'MASIH_SEKOLAH'
        }
      ])
      .select();

    if (studentError) throw studentError;

    // Alumni Bekerja
    const { data: workingAlumni, error: workingError } = await supabase
      .from('pengguna')
      .insert([
        {
          auth_id: '55555555-5555-5555-5555-555555555555',
          email: 'rini.wulandari@alumni.com',
          nama_lengkap: 'Rini Wulandari',
          peran: 'ALUMNI',
          telepon: '081234567895',
          alamat: 'Jl. Gatot Subroto No. 12, Jakarta',
          bio: 'Web Developer dengan pengalaman 2 tahun',
          angkatan: 2022,
          jurusan: 'RPL',
          cv_url: 'cv_rini.pdf',
          status_saat_ini: 'BEKERJA'
        },
        {
          auth_id: '66666666-6666-6666-6666-666666666666',
          email: 'joko.susilo@alumni.com',
          nama_lengkap: 'Joko Susilo',
          peran: 'ALUMNI',
          telepon: '081234567896',
          alamat: 'Jl. Pemuda No. 20, Surabaya',
          bio: 'Network Engineer bersertifikasi CCNA',
          angkatan: 2022,
          jurusan: 'TKJ',
          cv_url: 'cv_joko.pdf',
          status_saat_ini: 'BEKERJA'
        },
        {
          auth_id: '77777777-7777-7777-7777-777777777777',
          email: 'agus.salim@alumni.com',
          nama_lengkap: 'Agus Salim',
          peran: 'ALUMNI',
          telepon: '081234567897',
          alamat: 'Jl. Pendidikan No. 25, Jakarta',
          bio: 'Software Engineer di Gojek',
          angkatan: 2023,
          jurusan: 'RPL',
          cv_url: 'cv_agus.pdf',
          status_saat_ini: 'BEKERJA'
        }
      ])
      .select();

    if (workingError) throw workingError;

    // Alumni Kuliah
    const { data: collegeAlumni, error: collegeError } = await supabase
      .from('pengguna')
      .insert([
        {
          auth_id: '88888888-8888-8888-8888-888888888888',
          email: 'nina.herlina@alumni.com',
          nama_lengkap: 'Nina Herlina',
          peran: 'ALUMNI',
          telepon: '081234567898',
          alamat: 'Jl. Ilmu No. 8, Yogyakarta',
          bio: 'Mahasiswa Teknik Informatika UGM',
          angkatan: 2023,
          jurusan: 'RPL',
          cv_url: 'cv_nina.pdf',
          status_saat_ini: 'KULIAH'
        },
        {
          auth_id: '99999999-9999-9999-9999-999999999999',
          email: 'hendra.setiawan@alumni.com',
          nama_lengkap: 'Hendra Setiawan',
          peran: 'ALUMNI',
          telepon: '081234567899',
          alamat: 'Jl. Kampus No. 3, Bandung',
          bio: 'Mahasiswa Sistem Informasi ITB',
          angkatan: 2023,
          jurusan: 'TKJ',
          status_saat_ini: 'KULIAH'
        }
      ])
      .select();

    if (collegeError) throw collegeError;

    // Alumni Belum Bekerja
    const { data: unemployedAlumni, error: unemployedError } = await supabase
      .from('pengguna')
      .insert([
        {
          auth_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
          email: 'toni.wijaya@alumni.com',
          nama_lengkap: 'Toni Wijaya',
          peran: 'ALUMNI',
          telepon: '081234567900',
          alamat: 'Jl. Harapan No. 15, Jakarta',
          bio: 'Fresh graduate RPL, mencari kerja',
          angkatan: 2024,
          jurusan: 'RPL',
          cv_url: 'cv_toni.pdf',
          status_saat_ini: 'BELUM_BEKERJA'
        },
        {
          auth_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
          email: 'lina.marlina@alumni.com',
          nama_lengkap: 'Lina Marlina',
          peran: 'ALUMNI',
          telepon: '081234567901',
          alamat: 'Jl. Cendekia No. 7, Surabaya',
          bio: 'Lulusan TKJ, siap bekerja',
          angkatan: 2024,
          jurusan: 'TKJ',
          cv_url: 'cv_lina.pdf',
          status_saat_ini: 'BELUM_BEKERJA'
        }
      ])
      .select();

    if (unemployedError) throw unemployedError;

    console.log(`✅ Pengguna seeded: ${1 + (students?.length || 0) + (workingAlumni?.length || 0) + (collegeAlumni?.length || 0) + (unemployedAlumni?.length || 0)} users`);

    // ============================================
    // 3. Seed Lowongan
    // ============================================
    console.log('💼 Seeding Lowongan...');
    
    const jobTypes = ['FULLTIME', 'PARTTIME', 'INTERNSHIP', 'CONTRACT'] as const;
    
    const lowonganData = [
      {
        perusahaan_id: companies[0].id,
        judul: 'Frontend Developer',
        deskripsi: 'Mencari Frontend Developer berpengalaman dengan skill React.js dan Next.js',
        jenis: 'FULLTIME',
        lokasi: 'Jakarta Selatan',
        gaji_min: 5000000,
        gaji_max: 9000000,
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[0].id,
        judul: 'Backend Developer Trainee',
        deskripsi: 'Program pelatihan untuk backend developer junior',
        jenis: 'INTERNSHIP',
        lokasi: 'Jakarta Selatan (Hybrid)',
        gaji_min: 2500000,
        gaji_max: 3500000,
        tanggal_berakhir: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[1].id,
        judul: 'Graphic Designer',
        deskripsi: 'Dicari Graphic Designer kreatif untuk tim marketing',
        jenis: 'FULLTIME',
        lokasi: 'Bandung',
        gaji_min: 4000000,
        gaji_max: 6000000,
        tanggal_berakhir: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[1].id,
        judul: 'Content Creator Intern',
        deskripsi: 'Magang untuk membuat konten kreatif untuk media sosial',
        jenis: 'INTERNSHIP',
        lokasi: 'Bandung (Remote)',
        gaji_min: 1500000,
        gaji_max: 2000000,
        tanggal_berakhir: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[2].id,
        judul: 'Network Engineer',
        deskripsi: 'Membutuhkan Network Engineer untuk maintenance jaringan',
        jenis: 'FULLTIME',
        lokasi: 'Surabaya',
        gaji_min: 5000000,
        gaji_max: 7000000,
        tanggal_berakhir: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[3].id,
        judul: 'IT Support Staff',
        deskripsi: 'IT Support untuk bank digital terkemuka',
        jenis: 'CONTRACT',
        lokasi: 'Jakarta Pusat',
        gaji_min: 4500000,
        gaji_max: 6000000,
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[4].id,
        judul: 'Frontend Developer Intern',
        deskripsi: 'Program magang untuk frontend developer di startup edukasi',
        jenis: 'INTERNSHIP',
        lokasi: 'Yogyakarta',
        gaji_min: 2000000,
        gaji_max: 3000000,
        tanggal_berakhir: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[5].id,
        judul: 'Teknisi Otomotif',
        deskripsi: 'Dicari teknisi otomotif untuk bengkel resmi Astra',
        jenis: 'FULLTIME',
        lokasi: 'Jakarta Utara',
        gaji_min: 4000000,
        gaji_max: 5500000,
        tanggal_berakhir: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[6].id,
        judul: 'Software Engineer',
        deskripsi: 'Bergabung dengan tim engineering Gojek',
        jenis: 'FULLTIME',
        lokasi: 'Jakarta Selatan',
        gaji_min: 8000000,
        gaji_max: 15000000,
        tanggal_berakhir: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[6].id,
        judul: 'Data Analyst Intern',
        deskripsi: 'Magang untuk data analyst pemula di Gojek',
        jenis: 'INTERNSHIP',
        lokasi: 'Jakarta Selatan',
        gaji_min: 3000000,
        gaji_max: 4000000,
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[7].id,
        judul: 'Product Manager',
        deskripsi: 'Product Manager untuk e-commerce terbesar',
        jenis: 'FULLTIME',
        lokasi: 'Jakarta Selatan',
        gaji_min: 7000000,
        gaji_max: 12000000,
        tanggal_berakhir: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      }
    ];

    const { error: jobError } = await supabase.from('lowongan').insert(lowonganData);
    if (jobError) throw jobError;
    console.log(`✅ ${lowonganData.length} Lowongan seeded!`);

    // ============================================
    // 4. Seed Lamaran (Applications)
    // ============================================
    console.log('📝 Seeding Lamaran...');
    
    // Get all alumni and students for applications
    const { data: allApplicants } = await supabase
      .from('pengguna')
      .select('id')
      .in('peran', ['SISWA', 'ALUMNI']);
    
    const { data: allJobs } = await supabase
      .from('lowongan')
      .select('id');
    
    if (allApplicants && allJobs) {
      const applications = [];
      const statuses = ['PENDING', 'PROSES', 'DITERIMA', 'DITOLAK'];
      
      for (let i = 0; i < Math.min(20, allApplicants.length); i++) {
        const applicant = allApplicants[i % allApplicants.length];
        const job = allJobs[i % allJobs.length];
        
        applications.push({
          pengguna_id: applicant.id,
          lowongan_id: job.id,
          status: statuses[Math.floor(Math.random() * statuses.length)],
          catatan_pelamar: 'Saya sangat tertarik dengan posisi ini karena sesuai dengan latar belakang pendidikan saya.'
        });
      }
      
      const { error: applicationError } = await supabase.from('lamaran').insert(applications);
      if (applicationError) throw applicationError;
      console.log(`✅ ${applications.length} Lamaran seeded!`);
    }

    // ============================================
    // 5. Seed Bookmark
    // ============================================
    console.log('🔖 Seeding Bookmark...');
    
    if (allApplicants && allJobs) {
      const bookmarks = [];
      
      for (let i = 0; i < Math.min(15, allApplicants.length); i++) {
        const applicant = allApplicants[i % allApplicants.length];
        const job = allJobs[(i + 5) % allJobs.length];
        
        bookmarks.push({
          pengguna_id: applicant.id,
          lowongan_id: job.id
        });
      }
      
      const { error: bookmarkError } = await supabase.from('bookmark').insert(bookmarks);
      if (bookmarkError) throw bookmarkError;
      console.log(`✅ ${bookmarks.length} Bookmark seeded!`);
    }

    // ============================================
    // 6. Seed Riwayat Status
    // ============================================
    console.log('📊 Seeding Riwayat Status...');
    
    const { data: alumni } = await supabase
      .from('pengguna')
      .select('id, status_saat_ini, jurusan')
      .eq('peran', 'ALUMNI');
    
    if (alumni) {
      const statusHistory = [];
      
      for (const alum of alumni) {
        // Status awal: MASIH_SEKOLAH
        statusHistory.push({
          pengguna_id: alum.id,
          status_baru: 'MASIH_SEKOLAH',
          keterangan: 'Aktif sebagai siswa',
          tanggal_mulai: new Date(Date.now() - 2 * 365 * 24 * 60 * 60 * 1000).toISOString()
        });
        
        // Status setelah lulus
        if (alum.status_saat_ini === 'BEKERJA') {
          statusHistory.push({
            pengguna_id: alum.id,
            status_lama: 'MASIH_SEKOLAH',
            status_baru: 'BEKERJA',
            keterangan: 'Mulai bekerja setelah lulus',
            nama_perusahaan: alum.jurusan === 'RPL' ? 'PT Teknologi Nusantara' : 'Global Connect Net',
            posisi: alum.jurusan === 'RPL' ? 'Web Developer' : 'Network Support',
            tanggal_mulai: new Date(Date.now() - 1 * 365 * 24 * 60 * 60 * 1000).toISOString()
          });
        } else if (alum.status_saat_ini === 'KULIAH') {
          statusHistory.push({
            pengguna_id: alum.id,
            status_lama: 'MASIH_SEKOLAH',
            status_baru: 'KULIAH',
            keterangan: 'Melanjutkan studi ke perguruan tinggi',
            nama_universitas: 'Universitas Gadjah Mada',
            jurusan_kuliah: 'Teknik Informatika',
            semester: 3,
            tanggal_mulai: new Date(Date.now() - 1 * 365 * 24 * 60 * 60 * 1000).toISOString()
          });
        } else if (alum.status_saat_ini === 'BELUM_BEKERJA') {
          statusHistory.push({
            pengguna_id: alum.id,
            status_lama: 'MASIH_SEKOLAH',
            status_baru: 'BELUM_BEKERJA',
            keterangan: 'Sedang mencari pekerjaan',
            tanggal_mulai: new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000).toISOString()
          });
        }
      }
      
      const { error: riwayatError } = await supabase.from('riwayat_status').insert(statusHistory);
      if (riwayatError) throw riwayatError;
      console.log(`✅ ${statusHistory.length} Riwayat Status seeded!`);
    }

    // ============================================
    // 7. Seed Pencarian Kerja (for unemployed alumni)
    // ============================================
    console.log('🔍 Seeding Pencarian Kerja...');
    
    const { data: unemployed } = await supabase
      .from('pengguna')
      .select('id, jurusan')
      .eq('peran', 'ALUMNI')
      .eq('status_saat_ini', 'BELUM_BEKERJA');
    
    if (unemployed && unemployed.length > 0) {
      const jobSearch = unemployed.map(alum => ({
        pengguna_id: alum.id,
        status_pencarian: 'AKTIF',
        posisi_dicari: alum.jurusan === 'RPL' 
          ? ['Web Developer', 'Mobile Developer', 'Software Engineer']
          : ['Network Engineer', 'IT Support'],
        lokasi_dicari: ['Jakarta', 'Surabaya', 'Bandung'],
        gaji_harapan_min: 4000000,
        gaji_harapan_max: 7000000,
        metode_pencarian: ['ONLINE', 'JOB FAIR', 'REFERRAL'],
        kesulitan_ditemui: 'Kurang pengalaman dan persaingan ketat',
        terdaftar_di_bkk: true
      }));
      
      const { error: jobSearchError } = await supabase.from('pencarian_kerja').insert(jobSearch);
      if (jobSearchError) throw jobSearchError;
      console.log(`✅ ${jobSearch.length} Pencarian Kerja seeded!`);
    }

    // ============================================
    // 8. Seed Status Checkins
    // ============================================
    console.log('✅ Seeding Status Checkins...');
    
    const { data: allUsers } = await supabase
      .from('pengguna')
      .select('id, status_saat_ini, alamat')
      .in('peran', ['SISWA', 'ALUMNI']);
    
    if (allUsers) {
      const checkins = [];
      
      for (let i = 0; i < Math.min(15, allUsers.length); i++) {
        const user = allUsers[i];
        checkins.push({
          pengguna_id: user.id,
          status_checkin: user.status_saat_ini,
          catatan: 'Check-in rutin update status terkini',
          lokasi: user.alamat || 'Jakarta',
          ip_address: `192.168.1.${Math.floor(Math.random() * 254) + 1}`,
          user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        });
      }
      
      const { error: checkinError } = await supabase.from('status_checkins').insert(checkins);
      if (checkinError) throw checkinError;
      console.log(`✅ ${checkins.length} Status Checkins seeded!`);
    }

    // ============================================
    // Summary
    // ============================================
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('✨ SEEDING COMPLETED SUCCESSFULLY! ✨');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`📊 Summary:`);
    console.log(`  - Perusahaan: ${companies?.length || 0}`);
    console.log(`  - Pengguna: ${(admins?.length || 0) + (students?.length || 0) + (workingAlumni?.length || 0) + (collegeAlumni?.length || 0) + (unemployedAlumni?.length || 0)}`);
    console.log(`  - Lowongan: ${lowonganData.length}`);
    console.log(`  - Lamaran: 20+`);
    console.log(`  - Bookmark: 15+`);
    console.log(`  - Riwayat Status: generated`);
    console.log(`  - Pencarian Kerja: ${unemployed?.length || 0}`);
    console.log(`  - Status Checkins: 15+`);
    console.log('═══════════════════════════════════════════════════════════════');

  } catch (error) {
    console.error('❌ Error during seeding:', error);
  }
}

// Run the seed function
seed();