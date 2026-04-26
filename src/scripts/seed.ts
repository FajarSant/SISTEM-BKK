import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import path from "path";

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Helper function to disable RLS on all tables
async function disableRLS() {
  console.log("🔓 Disabling RLS on all tables...");

  const tables = [
    "perusahaan",
    "pengguna",
    "lowongan",
    "lamaran",
    "bookmark",
    "riwayat_status",
    "pencarian_kerja",
    "status_checkins",
  ];

  for (const table of tables) {
    try {
      // Try to disable RLS using SQL function
      const { error } = await supabase.rpc("exec_sql", {
        sql_query: `ALTER TABLE ${table} DISABLE ROW LEVEL SECURITY;`,
      });
      if (error && !error.message.includes("function")) {
        console.log(`⚠️ Could not disable RLS on ${table}: ${error.message}`);
      }
    } catch (e) {
      // If RPC doesn't exist, continue anyway
      console.log(
        `ℹ️ Skipping RLS disable for ${table} (exec_sql function not available)`,
      );
    }
  }
}

async function seed() {
  console.log("🚀 Starting seeding process...");
  console.log(
    "⚠️ Make sure you have disabled RLS on all tables in Supabase dashboard or run the SQL script first!",
  );

  try {
    // Try to disable RLS (optional - will continue if fails)
    await disableRLS();

    // ============================================
    // 1. Seed Perusahaan
    // ============================================
    console.log("🏢 Seeding Perusahaan...");

    // Clear existing data (optional)
    const { error: clearError } = await supabase
      .from("perusahaan")
      .delete()
      .neq("id", 0);
    if (clearError && !clearError.message.includes("does not exist")) {
      console.log(`⚠️ Could not clear perusahaan: ${clearError.message}`);
    }

    const companiesData = [
      {
        nama: "PT Teknologi Nusantara",
        deskripsi:
          "Perusahaan teknologi terkemuka di Indonesia fokus pada pengembangan perangkat lunak.",
        alamat: "Jl. Sudirman No. 123, Jakarta Selatan",
        website: "https://teknusa.co.id",
        email: "hrd@teknusa.co.id",
        telepon: "021-1234567",
        logo: "https://logo.clearbit.com/teknusa.co.id",
      },
      {
        nama: "Creative Hub Indonesia",
        deskripsi:
          "Agensi kreatif yang berfokus pada desain grafis dan pemasaran digital.",
        alamat: "Jl. Braga No. 45, Bandung",
        website: "https://creativehub.id",
        email: "jobs@creativehub.id",
        telepon: "022-7654321",
        logo: "https://logo.clearbit.com/creativehub.id",
      },
      {
        nama: "Global Connect Net",
        deskripsi:
          "Penyedia layanan infrastruktur jaringan dan keamanan siber.",
        alamat: "Jl. Pemuda No. 88, Surabaya",
        website: "https://globalconnect.net",
        email: "recruitment@globalconnect.net",
        telepon: "031-9876543",
        logo: "https://logo.clearbit.com/globalconnect.net",
      },
      {
        nama: "PT Bank Digital Indonesia",
        deskripsi: "Bank digital terdepan dengan layanan finansial modern.",
        alamat: "Jl. Gatot Subroto No. 50, Jakarta Pusat",
        website: "https://bankdigital.id",
        email: "karir@bankdigital.id",
        telepon: "021-5551234",
        logo: null,
      },
      {
        nama: "StartUp Edukasi Nusantara",
        deskripsi: "Platform edukasi online untuk siswa SMK.",
        alamat: "Jl. Pahlawan No. 12, Yogyakarta",
        website: "https://edunusa.id",
        email: "hr@edunusa.id",
        telepon: "0274-123456",
        logo: null,
      },
      {
        nama: "PT Astra Otomotif",
        deskripsi: "Perusahaan otomotif terkemuka di Indonesia.",
        alamat: "Jl. Gaya Motor Raya No. 8, Jakarta Utara",
        website: "https://astra.co.id",
        email: "recruitment@astra.co.id",
        telepon: "021-8889999",
        logo: null,
      },
      {
        nama: "Gojek Indonesia",
        deskripsi: "Decacorn teknologi Indonesia, penyedia layanan on-demand.",
        alamat: "Gojek Tower, Jl. TB Simatupang Kav. 89, Jakarta Selatan",
        website: "https://gojek.com",
        email: "career@gojek.com",
        telepon: "021-1238888",
        logo: "https://logo.clearbit.com/gojek.com",
      },
      {
        nama: "Tokopedia",
        deskripsi: "Platform e-commerce terbesar di Indonesia.",
        alamat: "Tokopedia Tower, Jl. Jend. Sudirman Kav. 52-53, Jakarta",
        website: "https://tokopedia.com",
        email: "recruit@tokopedia.com",
        telepon: "021-5556789",
        logo: "https://logo.clearbit.com/tokopedia.com",
      },
    ];

    let companies;
    const { data: insertedCompanies, error: companyError } = await supabase
      .from("perusahaan")
      .insert(companiesData)
      .select();

    if (companyError) {
      console.error("Error inserting companies:", companyError);
      throw companyError;
    }

    companies = insertedCompanies;
    console.log(`✅ ${companies?.length || 0} Perusahaan seeded!`);

    // ============================================
    // 2. Seed Pengguna (with NISN-based login)
    // ============================================
    console.log("👥 Seeding Pengguna...");

    // Clear existing users (optional, be careful!)
    const { error: clearUsersError } = await supabase
      .from("pengguna")
      .delete()
      .neq("id", 0);
    if (
      clearUsersError &&
      !clearUsersError.message.includes("does not exist")
    ) {
      console.log(`⚠️ Could not clear pengguna: ${clearUsersError.message}`);
    }

    const users = [
      // Admin
      {
        nisn: "1111111111",
        email: "admin@bkk.sch.id",
        nama: "Administrator BKK",
        peran: "ADMIN",
        telepon: "081234567890",
        alamat: "Jl. Pendidikan No. 1, Jakarta",
        bio: "Admin utama BKK SMK",
        kata_sandi: "admin123",
      },
      // Students (active)
      {
        nisn: "1234567890",
        email: "ahmad.fauzi@student.com",
        nama: "Ahmad Fauzi",
        peran: "SISWA",
        telepon: "081234567891",
        alamat: "Jl. Merdeka No. 10, Jakarta",
        bio: "Siswa RPL, tertarik pada web development",
        angkatan: 2025,
        jurusan: "RPL",
        kata_sandi: "siswa123",
      },
      {
        nisn: "1234567891",
        email: "siti.aisyah@student.com",
        nama: "Siti Aisyah",
        peran: "SISWA",
        telepon: "081234567892",
        alamat: "Jl. Sudirman No. 15, Bandung",
        bio: "Siswa TKJ, hobi networking",
        angkatan: 2025,
        jurusan: "TKJ",
        kata_sandi: "siswa123",
      },
      {
        nisn: "1234567892",
        email: "budi.santoso@student.com",
        nama: "Budi Santoso",
        peran: "SISWA",
        telepon: "081234567893",
        alamat: "Jl. Diponegoro No. 5, Surabaya",
        bio: "Siswa MM, suka desain grafis",
        angkatan: 2025,
        jurusan: "MM",
        kata_sandi: "siswa123",
      },
      {
        nisn: "1234567893",
        email: "diana.kartika@student.com",
        nama: "Diana Kartika",
        peran: "SISWA",
        telepon: "081234567894",
        alamat: "Jl. Thamrin No. 8, Medan",
        bio: "Siswa RPL, target jadi fullstack developer",
        angkatan: 2025,
        jurusan: "RPL",
        kata_sandi: "siswa123",
      },
      // Alumni Bekerja
      {
        nisn: "2022123456",
        email: "rini.wulandari@alumni.com",
        nama: "Rini Wulandari",
        peran: "ALUMNI",
        telepon: "081234567895",
        alamat: "Jl. Gatot Subroto No. 12, Jakarta",
        bio: "Web Developer dengan pengalaman 2 tahun",
        angkatan: 2022,
        jurusan: "RPL",
        status_saat_ini: "BEKERJA",
        kata_sandi: "alumni123",
      },
      {
        nisn: "2022123457",
        email: "joko.susilo@alumni.com",
        nama: "Joko Susilo",
        peran: "ALUMNI",
        telepon: "081234567896",
        alamat: "Jl. Pemuda No. 20, Surabaya",
        bio: "Network Engineer bersertifikasi CCNA",
        angkatan: 2022,
        jurusan: "TKJ",
        status_saat_ini: "BEKERJA",
        kata_sandi: "alumni123",
      },
      // Alumni Kuliah
      {
        nisn: "2023123456",
        email: "agus.salim@alumni.com",
        nama: "Agus Salim",
        peran: "ALUMNI",
        telepon: "081234567897",
        alamat: "Jl. Pendidikan No. 25, Jakarta",
        bio: "Software Engineer di Gojek",
        angkatan: 2023,
        jurusan: "RPL",
        status_saat_ini: "KULIAH",
        kata_sandi: "alumni123",
      },
      {
        nisn: "2023123457",
        email: "nina.herlina@alumni.com",
        nama: "Nina Herlina",
        peran: "ALUMNI",
        telepon: "081234567898",
        alamat: "Jl. Ilmu No. 8, Yogyakarta",
        bio: "Mahasiswa Teknik Informatika UGM",
        angkatan: 2023,
        jurusan: "RPL",
        status_saat_ini: "KULIAH",
        kata_sandi: "alumni123",
      },
      // Alumni Belum Bekerja
      {
        nisn: "2024123456",
        email: "toni.wijaya@alumni.com",
        nama: "Toni Wijaya",
        peran: "ALUMNI",
        telepon: "081234567900",
        alamat: "Jl. Harapan No. 15, Jakarta",
        bio: "Fresh graduate RPL, mencari kerja",
        angkatan: 2024,
        jurusan: "RPL",
        status_saat_ini: "BELUM_BEKERJA",
        kata_sandi: "alumni123",
      },
      {
        nisn: "2024123457",
        email: "lina.marlina@alumni.com",
        nama: "Lina Marlina",
        peran: "ALUMNI",
        telepon: "081234567901",
        alamat: "Jl. Cendekia No. 7, Surabaya",
        bio: "Lulusan TKJ, siap bekerja",
        angkatan: 2024,
        jurusan: "TKJ",
        status_saat_ini: "BELUM_BEKERJA",
        kata_sandi: "alumni123",
      },
    ];

    const insertedUsers = [];

    for (const user of users) {
      // Build insert object with all available fields
      const userData: any = {
        nisn: user.nisn,
        email: user.email,
        kata_sandi: user.kata_sandi, // Store plaintext password temporarily for RPC function
        nama: user.nama,
        peran: user.peran,
        is_active: true,
      };

      // Add optional fields if they exist
      if (user.telepon) userData.telepon = user.telepon;
      if (user.alamat) userData.alamat = user.alamat;
      if (user.bio) userData.bio = user.bio;
      if (user.angkatan) userData.angkatan = user.angkatan;
      if (user.jurusan) userData.jurusan = user.jurusan;
      if (user.status_saat_ini) userData.status_saat_ini = user.status_saat_ini;

      const { data: newUser, error: insertError } = await supabase
        .from("pengguna")
        .insert(userData)
        .select()
        .single();

      if (insertError) {
        console.error(
          `Failed to insert user ${user.nisn}:`,
          insertError.message,
        );
        continue;
      }

      insertedUsers.push(newUser);
      console.log(`✅ User ${user.nama} (${user.nisn}) created`);

      // Set kata_sandi using RPC function
      // try {
      //   const { error: passwordError } = await supabase.rpc(
      //     "update_password_direct",
      //     {
      //       p_nisn: user.nisn,
      //       p_password: user.kata_sandi,
      //     },
      //   );

      //   if (passwordError) {
      //     console.log(
      //       `⚠️ Could not set password for ${user.nisn}: ${passwordError.message}`,
      //     );
      //     console.log(
      //       `ℹ️ You may need to create the update_password_direct function in Supabase`,
      //     );
      //   } else {
      //     console.log(`🔑 Password set for ${user.nisn}`);
      //   }
      // } catch (e) {
      //   console.log(`⚠️ Password function error for ${user.nisn}:`, e);
      // }
    }

    console.log(`✅ ${insertedUsers.length} Pengguna seeded!`);

    if (!companies || companies.length === 0) {
      throw new Error("No companies found. Please check perusahaan seeding.");
    }

    // ============================================
    // 3. Seed Lowongan
    // ============================================
    console.log("💼 Seeding Lowongan...");

    const lowonganData = [
      {
        perusahaan_id: companies[0].id,
        judul: "Frontend Developer",
        deskripsi:
          "Mencari Frontend Developer dengan skill React.js dan Next.js. Fresh graduate dipersilakan.",
        tipe_pekerjaan: "FULLTIME",
        lokasi: "Jakarta Selatan",
        gaji_minimal: 5000000,
        gaji_maksimal: 9000000,
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
        apply_url: "https://teknusa.co.id/career/frontend",
      },
      {
        perusahaan_id: companies[0].id,
        judul: "Backend Developer Trainee",
        deskripsi:
          "Program pelatihan untuk backend developer junior. Belajar sambil kerja.",
        tipe_pekerjaan: "MAGANG",
        lokasi: "Jakarta Selatan (Hybrid)",
        gaji_minimal: 2500000,
        gaji_maksimal: 3500000,
        tanggal_berakhir: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
        apply_url: "https://teknusa.co.id/career/backend-trainee",
      },
      {
        perusahaan_id: companies[1].id,
        judul: "Graphic Designer",
        deskripsi:
          "Dicari Graphic Designer kreatif untuk tim marketing. Portfolio required.",
        tipe_pekerjaan: "FULLTIME",
        lokasi: "Bandung",
        gaji_minimal: 4000000,
        gaji_maksimal: 6000000,
        tanggal_berakhir: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
        apply_url: "https://creativehub.id/career/graphic-designer",
      },
      {
        perusahaan_id: companies[1].id,
        judul: "Content Creator Intern",
        deskripsi: "Magang untuk membuat konten kreatif untuk media sosial.",
        tipe_pekerjaan: "MAGANG",
        lokasi: "Bandung (Remote)",
        gaji_minimal: 1500000,
        gaji_maksimal: 2000000,
        tanggal_berakhir: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
      },
      {
        perusahaan_id: companies[2].id,
        judul: "Network Engineer",
        deskripsi:
          "Membutuhkan Network Engineer untuk maintenance jaringan. Sertifikasi CCNA nilai plus.",
        tipe_pekerjaan: "FULLTIME",
        lokasi: "Surabaya",
        gaji_minimal: 5000000,
        gaji_maksimal: 7000000,
        tanggal_berakhir: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
        apply_url: "https://globalconnect.net/career/network-engineer",
      },
      {
        perusahaan_id: companies[3].id,
        judul: "IT Support Staff",
        deskripsi:
          "IT Support untuk bank digital terkemuka. Pelatihan akan diberikan.",
        tipe_pekerjaan: "FULLTIME",
        lokasi: "Jakarta Pusat",
        gaji_minimal: 4500000,
        gaji_maksimal: 6000000,
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
      },
      {
        perusahaan_id: companies[4].id,
        judul: "Frontend Developer Intern",
        deskripsi:
          "Program magang untuk frontend developer di startup edukasi.",
        tipe_pekerjaan: "MAGANG",
        lokasi: "Yogyakarta",
        gaji_minimal: 2000000,
        gaji_maksimal: 3000000,
        tanggal_berakhir: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
      },
      {
        perusahaan_id: companies[5].id,
        judul: "Teknisi Otomotif",
        deskripsi: "Dicari teknisi otomotif untuk bengkel resmi Astra.",
        tipe_pekerjaan: "FULLTIME",
        lokasi: "Jakarta Utara",
        gaji_minimal: 4000000,
        gaji_maksimal: 5500000,
        tanggal_berakhir: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
      },
      {
        perusahaan_id: companies[6].id,
        judul: "Software Engineer",
        deskripsi:
          "Bergabung dengan tim engineering Gojek. Minimal pengalaman 1 tahun.",
        tipe_pekerjaan: "FULLTIME",
        lokasi: "Jakarta Selatan",
        gaji_minimal: 8000000,
        gaji_maksimal: 15000000,
        tanggal_berakhir: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
        apply_url: "https://gojek.com/career/software-engineer",
      },
      {
        perusahaan_id: companies[6].id,
        judul: "Data Analyst Intern",
        deskripsi: "Magang untuk data analyst pemula di Gojek.",
        tipe_pekerjaan: "MAGANG",
        lokasi: "Jakarta Selatan",
        gaji_minimal: 3000000,
        gaji_maksimal: 4000000,
        tanggal_berakhir: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
        apply_url: "https://gojek.com/career/data-analyst-intern",
      },
      {
        perusahaan_id: companies[7].id,
        judul: "Product Manager",
        deskripsi:
          "Product Manager untuk e-commerce terbesar. Memahami agile methodology.",
        tipe_pekerjaan: "FULLTIME",
        lokasi: "Jakarta Selatan",
        gaji_minimal: 7000000,
        gaji_maksimal: 12000000,
        tanggal_berakhir: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        is_active: true,
        apply_url: "https://tokopedia.com/career/product-manager",
      },
    ];

    const { error: jobError } = await supabase
      .from("lowongan")
      .insert(lowonganData);
    if (jobError) {
      console.error("Error inserting jobs:", jobError);
      throw jobError;
    }
    console.log(`✅ ${lowonganData.length} Lowongan seeded!`);

    // ============================================
    // 4. Seed Lamaran (Applications)
    // ============================================
    console.log("📝 Seeding Lamaran...");

    const { data: applicants } = await supabase
      .from("pengguna")
      .select("id")
      .in("peran", ["SISWA", "ALUMNI"]);

    const { data: jobs } = await supabase.from("lowongan").select("id");

    if (applicants && applicants.length > 0 && jobs && jobs.length > 0) {
      const applications = [];
      const statuses = ["PENDING", "DITINJAU", "DITERIMA", "DITOLAK"];

      for (let i = 0; i < applicants.length; i++) {
        const applicant = applicants[i];
        const numApplications = Math.floor(Math.random() * 2) + 2;

        for (let j = 0; j < numApplications && j < jobs.length; j++) {
          const jobIndex = (i + j) % jobs.length;
          applications.push({
            pengguna_id: applicant.id,
            lowongan_id: jobs[jobIndex].id,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            resume_url: `https://storage.bkk.com/resume/${applicant.id}.pdf`,
            catatan:
              "Saya sangat tertarik dengan posisi ini karena sesuai dengan latar belakang pendidikan saya.",
          });
        }
      }

      const uniqueApps = applications.filter(
        (app, index, self) =>
          index ===
          self.findIndex(
            (a) =>
              a.pengguna_id === app.pengguna_id &&
              a.lowongan_id === app.lowongan_id,
          ),
      );

      if (uniqueApps.length > 0) {
        const { error: applicationError } = await supabase
          .from("lamaran")
          .insert(uniqueApps);
        if (applicationError) {
          console.log(`⚠️ Could not seed lamaran: ${applicationError.message}`);
        } else {
          console.log(`✅ ${uniqueApps.length} Lamaran seeded!`);
        }
      }
    }

    // ============================================
    // 5. Seed Bookmark
    // ============================================
    console.log("🔖 Seeding Bookmark...");

    if (applicants && applicants.length > 0 && jobs && jobs.length > 0) {
      const bookmarks = [];

      for (let i = 0; i < Math.min(15, applicants.length); i++) {
        const applicant = applicants[i % applicants.length];
        const job = jobs[(i + 5) % jobs.length];

        bookmarks.push({
          pengguna_id: applicant.id,
          lowongan_id: job.id,
        });
      }

      if (bookmarks.length > 0) {
        const { error: bookmarkError } = await supabase
          .from("bookmark")
          .insert(bookmarks);
        if (bookmarkError) {
          console.log(`⚠️ Could not seed bookmark: ${bookmarkError.message}`);
        } else {
          console.log(`✅ ${bookmarks.length} Bookmark seeded!`);
        }
      }
    }

    // ============================================
    // 6. Seed Riwayat Status (for alumni)
    // ============================================
    console.log("📊 Seeding Riwayat Status...");

    const { data: alumni } = await supabase
      .from("pengguna")
      .select("id, nama, status_saat_ini")
      .eq("peran", "ALUMNI");

    if (alumni && alumni.length > 0) {
      const riwayatData = [];

      for (const alumnus of alumni) {
        if (alumnus.status_saat_ini === "BEKERJA") {
          riwayatData.push({
            pengguna_id: alumnus.id,
            status_baru: "BEKERJA",
            keterangan: "Mulai bekerja setelah lulus",
            nama_perusahaan: [
              "PT Teknologi Nusantara",
              "Gojek Indonesia",
              "Tokopedia",
            ][Math.floor(Math.random() * 3)],
            posisi: ["Web Developer", "Software Engineer", "IT Support"][
              Math.floor(Math.random() * 3)
            ],
            tanggal_mulai: new Date(
              Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000,
            )
              .toISOString()
              .split("T")[0],
          });
        } else if (alumnus.status_saat_ini === "KULIAH") {
          riwayatData.push({
            pengguna_id: alumnus.id,
            status_baru: "KULIAH",
            keterangan: "Melanjutkan pendidikan ke jenjang S1",
            nama_universitas: ["UGM", "ITB", "UI"][
              Math.floor(Math.random() * 3)
            ],
            jurusan_kuliah: "Teknik Informatika",
            tanggal_mulai: new Date(
              Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000,
            )
              .toISOString()
              .split("T")[0],
          });
        } else if (alumnus.status_saat_ini === "BELUM_BEKERJA") {
          riwayatData.push({
            pengguna_id: alumnus.id,
            status_baru: "BELUM_BEKERJA",
            keterangan: "Sedang aktif mencari pekerjaan",
            tanggal_mulai: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
              .toISOString()
              .split("T")[0],
          });
        }
      }

      if (riwayatData.length > 0) {
        const { error: riwayatError } = await supabase
          .from("riwayat_status")
          .insert(riwayatData);
        if (riwayatError) {
          console.log(
            `⚠️ Could not seed riwayat_status: ${riwayatError.message}`,
          );
        } else {
          console.log(`✅ ${riwayatData.length} Riwayat Status seeded!`);
        }
      }
    }

    // ============================================
    // 7. Seed Pencarian Kerja (Job Search)
    // ============================================
    console.log("🔎 Seeding Pencarian Kerja...");

    if (alumni && alumni.length > 0) {
      const pencarianData = alumni
        .filter((a) => a.status_saat_ini === "BELUM_BEKERJA")
        .map((a) => ({
          pengguna_id: a.id,
          status_pencarian: "AKTIF",
          posisi_dicari: [
            "Web Developer",
            "IT Support",
            "Admin",
            "Teknisi",
            "Graphic Designer",
          ].slice(0, Math.floor(Math.random() * 2) + 2),
          lokasi_dicari: ["Jakarta", "Bandung", "Surabaya", "Yogyakarta"].slice(
            0,
            Math.floor(Math.random() * 2) + 2,
          ),
          gaji_harapan_min: 3500000,
          gaji_harapan_max: 6500000,
          tipe_pekerjaan_dicari: ["FULLTIME"],
          metode_pencarian: ["BKK", "Website Perusahaan", "Media Sosial"],
          kesulitan_ditemui: [
            "Kurang pengalaman",
            "Persaingan tinggi",
            "Belum ada panggilan",
          ].sort(() => 0.5 - Math.random())[0],
          terdaftar_di_bkk: true,
          pernah_direkomendasikan: false,
        }));

      if (pencarianData.length > 0) {
        const { error: pencarianError } = await supabase
          .from("pencarian_kerja")
          .insert(pencarianData);
        if (pencarianError) {
          console.log(
            `⚠️ Could not seed pencarian_kerja: ${pencarianError.message}`,
          );
        } else {
          console.log(`✅ ${pencarianData.length} Pencarian Kerja seeded!`);
        }
      } else {
        console.log(
          "ℹ️ No alumni with BELUM_BEKERJA status found for pencarian_kerja seed.",
        );
      }
    }

    // ============================================
    // 8. Seed Status Check-ins
    // ============================================
    console.log("📍 Seeding Status Check-ins...");

    const adminUser = insertedUsers.find((u: any) => u.peran === "ADMIN");

    if (alumni && alumni.length > 0) {
      const checkinsData = alumni.flatMap((a) => {
        const jumlahCheckin = Math.floor(Math.random() * 2) + 1;
        return Array.from({ length: jumlahCheckin }).map(() => ({
          pengguna_id: a.id,
          status_checkin: a.status_saat_ini,
          catatan: [
            "Update status berkala",
            "Follow-up tracer study",
            "Konfirmasi aktivitas",
          ].sort(() => 0.5 - Math.random())[0],
          lokasi: ["Jakarta", "Bandung", "Surabaya", "Yogyakarta"].sort(
            () => 0.5 - Math.random(),
          )[0],
          updated_by: adminUser?.id || null,
          ip_address: "127.0.0.1",
          user_agent: "seed-script",
        }));
      });

      if (checkinsData.length > 0) {
        const { error: checkinsError } = await supabase
          .from("status_checkins")
          .insert(checkinsData);
        if (checkinsError) {
          console.log(
            `⚠️ Could not seed status_checkins: ${checkinsError.message}`,
          );
        } else {
          console.log(`✅ ${checkinsData.length} Status Check-ins seeded!`);
        }
      }
    }

    // ============================================
    // Summary
    // ============================================
    console.log(
      "\n═══════════════════════════════════════════════════════════",
    );
    console.log("✨ SEEDING COMPLETED SUCCESSFULLY! ✨");
    console.log("═══════════════════════════════════════════════════════════");
    console.log("📊 Summary:");
    console.log(`  - Perusahaan: ${companies?.length || 0}`);
    console.log(`  - Pengguna: ${insertedUsers.length}`);
    console.log(`  - Lowongan: ${lowonganData.length}`);
    console.log("\n🔑 Login Credentials (NISN-based):");
    console.log("  ┌─────────────────────────────────────────────────┐");
    console.log("  │ ADMIN:                                          │");
    console.log("  │   NISN: 1111111111                              │");
    console.log("  │   Password: admin123                            │");
    console.log("  ├─────────────────────────────────────────────────┤");
    console.log("  │ STUDENTS (Password: siswa123):                  │");
    console.log("  │   1234567890 - Ahmad Fauzi (RPL)               │");
    console.log("  │   1234567891 - Siti Aisyah (TKJ)               │");
    console.log("  │   1234567892 - Budi Santoso (MM)               │");
    console.log("  │   1234567893 - Diana Kartika (RPL)             │");
    console.log("  ├─────────────────────────────────────────────────┤");
    console.log("  │ ALUMNI (Password: alumni123):                   │");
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
