import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log('🚀 Starting seeding process...');

  try {
    // 1. Seed Perusahaan
    console.log('🏢 Seeding Perusahaan...');
    const { data: companies, error: companyError } = await supabase
      .from('perusahaan')
      .insert([
        {
          nama: 'PT Teknologi Nusantara',
          deskripsi: 'Perusahaan teknologi terkemuka di Indonesia fokus pada pengembangan perangkat lunak.',
          alamat: 'Jl. Sudirman No. 123, Jakarta Selatan',
          website: 'https://teknusa.co.id',
          email_kontak: 'hrd@teknusa.co.id'
        },
        {
          nama: 'Creative Hub Indonesia',
          deskripsi: 'Agensi kreatif yang berfokus pada desain grafis dan pemasaran digital.',
          alamat: 'Jl. Braga No. 45, Bandung',
          website: 'https://creativehub.id',
          email_kontak: 'jobs@creativehub.id'
        },
        {
          nama: 'Global Connect Net',
          deskripsi: 'Penyedia layanan infrastruktur jaringan dan keamanan siber.',
          alamat: 'Jl. Pemuda No. 88, Surabaya',
          website: 'https://globalconnect.net',
          email_kontak: 'recruitment@globalconnect.net'
        }
      ])
      .select();

    if (companyError) throw companyError;
    console.log('✅ Perusahaan seeded!');

    // 2. Seed Lowongan
    console.log('💼 Seeding Lowongan...');
    const jobTypes = ['FULLTIME', 'PARTTIME', 'INTERNSHIP', 'CONTRACT'];
    
    const lowonganData = [
      {
        perusahaan_id: companies[0].id,
        judul: 'Software Engineer Trainee',
        deskripsi: 'Program percepatan karir untuk lulusan SMK Jurusan RPL.',
        jenis: 'FULLTIME',
        lokasi: 'Jakarta Selatan',
        gaji_min: 6000000,
        gaji_max: 8000000,
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[1].id,
        judul: 'Graphic Designer Intern',
        deskripsi: 'Magang untuk siswa/alumni SMK Jurusan Multimedia/DKV.',
        jenis: 'INTERNSHIP',
        lokasi: 'Bandung (Remote)',
        gaji_min: 1500000,
        gaji_max: 2500000,
        tanggal_berakhir: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      },
      {
        perusahaan_id: companies[2].id,
        judul: 'Junior Network Administrator',
        deskripsi: 'Dicari teknisi jaringan yang memahami mikrotik dan cisco.',
        jenis: 'FULLTIME',
        lokasi: 'Surabaya',
        gaji_min: 4500000,
        gaji_max: 5500000,
        tanggal_berakhir: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        is_active: true
      }
    ];

    const { error: jobError } = await supabase.from('lowongan').insert(lowonganData);
    if (jobError) throw jobError;
    console.log('✅ Lowongan seeded!');

    console.log('✨ Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
  }
}

seed();
