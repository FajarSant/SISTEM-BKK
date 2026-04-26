-- ============================================
-- MIGRASI SUPABASE UNTUK SISTEM BKK
-- BURSA KERJA KHUSUS + TRACER STUDY
-- ============================================

-- Aktifkan ekstensi yang diperlukan
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ============================================
-- JENIS DATA (ENUM)
-- ============================================

-- Hapus tipe yang sudah ada jika perlu (untuk reset)
DROP TYPE IF EXISTS peran_pengguna CASCADE;
DROP TYPE IF EXISTS tipe_pekerjaan CASCADE;
DROP TYPE IF EXISTS status_pekerjaan CASCADE;
DROP TYPE IF EXISTS status_lamaran CASCADE;

-- Buat ENUM types
CREATE TYPE peran_pengguna AS ENUM ('admin', 'siswa', 'alumni');
CREATE TYPE tipe_pekerjaan AS ENUM ('FULLTIME', 'PARTTIME', 'MAGANG', 'FREELANCE', 'KONTRAK');
CREATE TYPE status_pekerjaan AS ENUM ('SEKOLAH', 'KULIAH', 'BEKERJA', 'MENGANGGUR', 'MAGANG');
CREATE TYPE status_lamaran AS ENUM ('DIPROSES', 'DITINJAU', 'DITERIMA', 'DITOLAK');

-- ============================================
-- TABEL UTAMA
-- ============================================

-- 1. Tabel Pengguna
DROP TABLE IF EXISTS pengguna CASCADE;
CREATE TABLE pengguna (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nisn VARCHAR(20) UNIQUE NOT NULL,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    kata_sandi VARCHAR(255),
    peran peran_pengguna NOT NULL DEFAULT 'siswa',
    telepon VARCHAR(15),
    alamat TEXT,
    bio TEXT,
    tanggal_lahir DATE,
    jenis_kelamin VARCHAR(1) CHECK (jenis_kelamin IN ('L', 'P')),
    angkatan INTEGER,
    jurusan VARCHAR(50),
    status_saat_ini status_pekerjaan DEFAULT 'SEKOLAH',
    is_active BOOLEAN DEFAULT true,
    dibuat_pada TIMESTAMPTZ DEFAULT NOW(),
    diperbarui_pada TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabel Perusahaan
DROP TABLE IF EXISTS perusahaan CASCADE;
CREATE TABLE perusahaan (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nama VARCHAR(100) NOT NULL,
    logo TEXT,
    alamat TEXT NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telepon VARCHAR(15),
    website VARCHAR(255),
    deskripsi TEXT,
    dibuat_pada TIMESTAMPTZ DEFAULT NOW(),
    diperbarui_pada TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabel Lowongan Pekerjaan
DROP TABLE IF EXISTS lowongan CASCADE;
CREATE TABLE lowongan (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    perusahaan_id UUID NOT NULL REFERENCES perusahaan(id) ON DELETE CASCADE,
    judul VARCHAR(100) NOT NULL,
    deskripsi TEXT NOT NULL,
    persyaratan TEXT,
    lokasi VARCHAR(100),
    gaji_minimal BIGINT,
    gaji_maksimal BIGINT,
    tipe_pekerjaan tipe_pekerjaan NOT NULL,
    tanggal_berakhir DATE,
    is_active BOOLEAN DEFAULT true,
    dibuat_pada TIMESTAMPTZ DEFAULT NOW(),
    diperbarui_pada TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabel Lamaran Pekerjaan
DROP TABLE IF EXISTS lamaran CASCADE;
CREATE TABLE lamaran (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pengguna_id UUID NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
    lowongan_id UUID NOT NULL REFERENCES lowongan(id) ON DELETE CASCADE,
    status status_lamaran DEFAULT 'DIPROSES',
    resume_url TEXT,
    catatan TEXT,
    tanggal_lamar TIMESTAMPTZ DEFAULT NOW(),
    diperbarui_pada TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pengguna_id, lowongan_id)
);

-- 5. Tabel Bookmark (Lowongan Tersimpan)
DROP TABLE IF EXISTS bookmark CASCADE;
CREATE TABLE bookmark (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pengguna_id UUID NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
    lowongan_id UUID NOT NULL REFERENCES lowongan(id) ON DELETE CASCADE,
    dibuat_pada TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pengguna_id, lowongan_id)
);

-- ============================================
-- TABEL TRACER STUDY
-- ============================================

-- 6. Tabel Riwayat Status (untuk tracer study)
DROP TABLE IF EXISTS riwayat_status CASCADE;
CREATE TABLE riwayat_status (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pengguna_id UUID NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
    status_lama status_pekerjaan,
    status_baru status_pekerjaan NOT NULL,
    keterangan TEXT,
    
    -- Untuk yang bekerja
    nama_perusahaan TEXT,
    posisi TEXT,
    tanggal_mulai_kerja DATE,
    gaji_perkiraan BIGINT,
    
    -- Untuk yang kuliah
    nama_universitas TEXT,
    jurusan_kuliah TEXT,
    semester INTEGER,
    
    tanggal_mulai DATE NOT NULL DEFAULT CURRENT_DATE,
    tanggal_selesai DATE,
    dibuat_pada TIMESTAMPTZ DEFAULT NOW(),
    
    CONSTRAINT tgl_valid CHECK (tanggal_selesai IS NULL OR tanggal_selesai >= tanggal_mulai)
);

-- 7. Tabel Pencarian Kerja (khusus alumni yang belum bekerja)
DROP TABLE IF EXISTS pencarian_kerja CASCADE;
CREATE TABLE pencarian_kerja (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pengguna_id UUID NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
    status_pencarian VARCHAR(20) DEFAULT 'AKTIF',
    posisi_dicari TEXT[],
    lokasi_dicari TEXT[],
    gaji_harapan_min BIGINT,
    gaji_harapan_max BIGINT,
    tipe_pekerjaan_dicari tipe_pekerjaan[],
    metode_pencarian TEXT[],
    kesulitan TEXT,
    terdaftar_di_bkk BOOLEAN DEFAULT true,
    pernah_direkomendasikan BOOLEAN DEFAULT false,
    dibuat_pada TIMESTAMPTZ DEFAULT NOW(),
    diperbarui_pada TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pengguna_id)
);

-- 8. Tabel Check-in Status (update berkala dari alumni)
DROP TABLE IF EXISTS checkin_status CASCADE;
CREATE TABLE checkin_status (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pengguna_id UUID NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
    status_checkin status_pekerjaan NOT NULL,
    catatan TEXT,
    lokasi TEXT,
    ip_address INET,
    dibuat_pada TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEKS UNTUK PERFORMANCE
-- ============================================

CREATE INDEX idx_pengguna_nisn ON pengguna(nisn);
CREATE INDEX idx_pengguna_email ON pengguna(email);
CREATE INDEX idx_pengguna_peran ON pengguna(peran);
CREATE INDEX idx_pengguna_status ON pengguna(status_saat_ini);
CREATE INDEX idx_pengguna_angkatan ON pengguna(angkatan);

CREATE INDEX idx_lowongan_perusahaan ON lowongan(perusahaan_id);
CREATE INDEX idx_lowongan_tipe ON lowongan(tipe_pekerjaan);
CREATE INDEX idx_lowongan_tanggal ON lowongan(tanggal_berakhir);
CREATE INDEX idx_lowongan_active ON lowongan(is_active);

CREATE INDEX idx_lamaran_pengguna ON lamaran(pengguna_id);
CREATE INDEX idx_lamaran_lowongan ON lamaran(lowongan_id);
CREATE INDEX idx_lamaran_status ON lamaran(status);

CREATE INDEX idx_riwayat_pengguna ON riwayat_status(pengguna_id, tanggal_mulai);

-- ============================================
-- FUNGSI OTOMATIS (TRIGGERS)
-- ============================================

-- 1. Update otomatis kolom 'diperbarui_pada'
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.diperbarui_pada = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_pengguna_timestamp ON pengguna;
CREATE TRIGGER update_pengguna_timestamp BEFORE UPDATE ON pengguna 
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS update_perusahaan_timestamp ON perusahaan;
CREATE TRIGGER update_perusahaan_timestamp BEFORE UPDATE ON perusahaan 
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS update_lowongan_timestamp ON lowongan;
CREATE TRIGGER update_lowongan_timestamp BEFORE UPDATE ON lowongan 
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS update_lamaran_timestamp ON lamaran;
CREATE TRIGGER update_lamaran_timestamp BEFORE UPDATE ON lamaran 
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

-- 2. Update status pengguna berdasarkan riwayat terbaru
CREATE OR REPLACE FUNCTION update_pengguna_status()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE pengguna 
    SET status_saat_ini = NEW.status_baru
    WHERE id = NEW.pengguna_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_status_pengguna ON riwayat_status;
CREATE TRIGGER trigger_update_status_pengguna
AFTER INSERT ON riwayat_status
FOR EACH ROW
WHEN (NEW.tanggal_selesai IS NULL)
EXECUTE FUNCTION update_pengguna_status();

-- 3. Akhiri status sebelumnya saat menambah status baru
CREATE OR REPLACE FUNCTION akhiri_status_sebelumnya()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE riwayat_status
    SET tanggal_selesai = NEW.tanggal_mulai - INTERVAL '1 day'
    WHERE pengguna_id = NEW.pengguna_id 
      AND tanggal_selesai IS NULL 
      AND id != NEW.id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_akhiri_status ON riwayat_status;
CREATE TRIGGER trigger_akhiri_status
BEFORE INSERT ON riwayat_status
FOR EACH ROW
EXECUTE FUNCTION akhiri_status_sebelumnya();

-- ============================================
-- FUNGSI AUTENTIKASI
-- ============================================

-- Fungsi untuk set password (bcrypt)
CREATE OR REPLACE FUNCTION set_password(p_nisn TEXT, p_password TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE pengguna
    SET kata_sandi = crypt(p_password, gen_salt('bf'))
    WHERE nisn = p_nisn;
    RETURN FOUND;
END;
$$;

-- Fungsi alternatif untuk update password (kompatibilitas)
CREATE OR REPLACE FUNCTION update_password_direct(p_nisn TEXT, p_password TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE pengguna
    SET kata_sandi = crypt(p_password, gen_salt('bf'))
    WHERE nisn = p_nisn;
    RETURN FOUND;
END;
$$;

-- Fungsi untuk verifikasi login
CREATE OR REPLACE FUNCTION login(p_nisn TEXT, p_password TEXT)
RETURNS TABLE(
    user_id UUID,
    nama VARCHAR,
    peran peran_pengguna,
    email VARCHAR,
    angkatan INTEGER,
    jurusan VARCHAR,
    status status_pekerjaan
) AS $$
BEGIN
    RETURN QUERY
    SELECT p.id, p.nama, p.peran, p.email, p.angkatan, p.jurusan, p.status_saat_ini
    FROM pengguna p
    WHERE p.nisn = p_nisn
      AND p.kata_sandi = crypt(p_password, p.kata_sandi)
      AND p.is_active = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- VIEW (LAPORAN & STATISTIK)
-- ============================================

-- 1. Ringkasan status alumni berdasarkan angkatan
CREATE OR REPLACE VIEW statistik_alumni AS
SELECT 
    angkatan,
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE status_saat_ini = 'BEKERJA') AS bekerja,
    COUNT(*) FILTER (WHERE status_saat_ini = 'KULIAH') AS kuliah,
    COUNT(*) FILTER (WHERE status_saat_ini = 'MENGANGGUR') AS menganggur,
    ROUND(COUNT(*) FILTER (WHERE status_saat_ini = 'BEKERJA') * 100.0 / NULLIF(COUNT(*), 0), 2) AS persentase_bekerja
FROM pengguna
WHERE peran = 'alumni'
GROUP BY angkatan
ORDER BY angkatan DESC;

-- 2. Data tracer study lengkap
CREATE OR REPLACE VIEW tracer_study AS
SELECT 
    p.id,
    p.nama,
    p.nisn,
    p.angkatan,
    p.jurusan,
    p.status_saat_ini,
    p.email,
    p.telepon,
    rs.nama_perusahaan,
    rs.posisi,
    rs.tanggal_mulai_kerja,
    rs.nama_universitas,
    rs.jurusan_kuliah,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, p.dibuat_pada)) AS tahun_setelah_lulus
FROM pengguna p
LEFT JOIN riwayat_status rs ON p.id = rs.pengguna_id AND rs.tanggal_selesai IS NULL
WHERE p.peran = 'alumni'
ORDER BY p.angkatan DESC, p.nama;

-- 3. Laporan alumni yang belum bekerja (menganggur)
CREATE OR REPLACE VIEW laporan_pengangguran AS
SELECT 
    p.angkatan,
    p.jurusan,
    COUNT(*) AS jumlah,
    STRING_AGG(p.nama, ', ' ORDER BY p.nama) AS daftar_alumni,
    pc.posisi_dicari,
    pc.kesulitan
FROM pengguna p
LEFT JOIN pencarian_kerja pc ON p.id = pc.pengguna_id
WHERE p.peran = 'alumni' AND p.status_saat_ini = 'MENGANGGUR'
GROUP BY p.angkatan, p.jurusan, pc.posisi_dicari, pc.kesulitan
ORDER BY p.angkatan DESC, jumlah DESC;

-- 4. Laporan lowongan aktif
CREATE OR REPLACE VIEW lowongan_aktif AS
SELECT 
    l.id,
    l.judul,
    p.nama AS perusahaan,
    l.lokasi,
    l.tipe_pekerjaan,
    l.gaji_minimal,
    l.gaji_maksimal,
    l.tanggal_berakhir,
    COUNT(lm.id) AS jumlah_pelamar
FROM lowongan l
JOIN perusahaan p ON l.perusahaan_id = p.id
LEFT JOIN lamaran lm ON l.id = lm.lowongan_id
WHERE l.is_active = true 
  AND (l.tanggal_berakhir IS NULL OR l.tanggal_berakhir >= CURRENT_DATE)
GROUP BY l.id, p.nama
ORDER BY l.dibuat_pada DESC;

-- ============================================
-- NONAKTIFKAN RLS SEMENTARA
-- ============================================

ALTER TABLE IF EXISTS pengguna DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS perusahaan DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS lowongan DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS lamaran DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS bookmark DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS riwayat_status DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS pencarian_kerja DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS checkin_status DISABLE ROW LEVEL SECURITY;

-- ============================================
-- VERIFIKASI
-- ============================================

DO $$
DECLARE
    table_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO table_count FROM pg_tables WHERE schemaname = 'public';
    RAISE NOTICE '✅ Database berhasil dimigrasi! % tabel telah dibuat.', table_count;
END $$;

-- ============================================
-- CATATAN PENGGUNAAN
-- ============================================
/*
CARA LOGIN:
SELECT * FROM login('nisn_siswa', 'password');

CARA SET PASSWORD:
SELECT set_password('nisn_siswa', 'password_baru');

LIHAT STATISTIK:
SELECT * FROM statistik_alumni;

LIHAT TRACER STUDY:
SELECT * FROM tracer_study;

LIHAT LOWONGAN AKTIF:
SELECT * FROM lowongan_aktif;

LIHAT LAPORAN PENGANGGURAN:
SELECT * FROM laporan_pengangguran;

LIHAT SEMUA TABEL:
SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;
*/