-- ============================================
-- ADD STUDY & EMPLOYMENT STATUS TRACKING
-- FIXED FOR SUPABASE MIGRATION
-- ============================================

-- 1. Create enums for status tracking (with safety checks)
DO $$ BEGIN
    CREATE TYPE status_aktif AS ENUM ('MASIH_SEKOLAH', 'KULIAH', 'BEKERJA', 'BELUM_BEKERJA', 'MAGANG', 'PRAKERJA');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
    CREATE TYPE kategori_pekerjaan AS ENUM ('SWASTA', 'NEGERI', 'WIRAUSAHA', 'FREELANCE', 'INTERNSHIP', 'LAINNYA');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 2. Add missing columns to PENGGUNA table (angkatan and jurusan)
DO $$ BEGIN
    ALTER TABLE pengguna ADD COLUMN IF NOT EXISTS angkatan INTEGER;
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

DO $$ BEGIN
    ALTER TABLE pengguna ADD COLUMN IF NOT EXISTS jurusan TEXT;
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

-- 3. Add status columns to PENGGUNA table
DO $$ BEGIN
    ALTER TABLE pengguna ADD COLUMN IF NOT EXISTS status_saat_ini status_aktif DEFAULT 'MASIH_SEKOLAH';
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

DO $$ BEGIN
    ALTER TABLE pengguna ADD COLUMN IF NOT EXISTS status_updated_at TIMESTAMPTZ DEFAULT NOW();
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

DO $$ BEGIN
    ALTER TABLE pengguna ADD COLUMN IF NOT EXISTS update_berikutnya DATE;
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

-- 4. Create riwayat_status table
CREATE TABLE IF NOT EXISTS riwayat_status (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pengguna_id UUID REFERENCES pengguna(id) ON DELETE CASCADE,
    status_lama status_aktif,
    status_baru status_aktif NOT NULL,
    keterangan TEXT,
    nama_perusahaan TEXT,
    posisi TEXT,
    kategori_pekerjaan kategori_pekerjaan,
    tanggal_mulai_kerja DATE,
    gaji_perkiraan BIGINT,
    nama_universitas TEXT,
    jurusan_kuliah TEXT,
    semester INTEGER,
    tingkatan_kelas TEXT,
    jurusan_sekolah TEXT,
    tanggal_mulai DATE NOT NULL DEFAULT CURRENT_DATE,
    tanggal_berakhir DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT tanggal_valid CHECK (tanggal_berakhir IS NULL OR tanggal_berakhir >= tanggal_mulai)
);

-- 5. Create status_checkins table
CREATE TABLE IF NOT EXISTS status_checkins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pengguna_id UUID REFERENCES pengguna(id) ON DELETE CASCADE,
    status_checkin status_aktif NOT NULL,
    catatan TEXT,
    lokasi TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID,
    ip_address INET,
    user_agent TEXT
);

-- 6. Create pencarian_kerja table
CREATE TABLE IF NOT EXISTS pencarian_kerja (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pengguna_id UUID REFERENCES pengguna(id) ON DELETE CASCADE,
    status_pencarian VARCHAR(20) DEFAULT 'AKTIF',
    posisi_dicari TEXT[],
    lokasi_dicari TEXT[],
    gaji_harapan_min BIGINT,
    gaji_harapan_max BIGINT,
    tipe_pekerjaan_dicari jenis_pekerjaan[],
    metode_pencarian TEXT[],
    kesulitan_ditemui TEXT,
    terdaftar_di_bkk BOOLEAN DEFAULT TRUE,
    pernah_direkomendasikan BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pengguna_id)
);

-- 7. Add indexes (with existence checks)
DO $$ BEGIN
    CREATE INDEX IF NOT EXISTS idx_pengguna_status ON pengguna(status_saat_ini);
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

DO $$ BEGIN
    CREATE INDEX IF NOT EXISTS idx_pengguna_angkatan_status ON pengguna(angkatan, status_saat_ini);
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

CREATE INDEX IF NOT EXISTS idx_riwayat_status_pengguna ON riwayat_status(pengguna_id, tanggal_mulai);
CREATE INDEX IF NOT EXISTS idx_riwayat_status_aktif ON riwayat_status(pengguna_id) WHERE tanggal_berakhir IS NULL;
CREATE INDEX IF NOT EXISTS idx_status_checkins_pengguna ON status_checkins(pengguna_id, created_at);
CREATE INDEX IF NOT EXISTS idx_pencarian_kerja_pengguna ON pencarian_kerja(pengguna_id);

-- 8. Create function to update status (with safe replacement)
CREATE OR REPLACE FUNCTION update_pengguna_status()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE pengguna 
    SET status_saat_ini = NEW.status_baru,
        status_updated_at = NOW(),
        update_berikutnya = CASE 
            WHEN NEW.status_baru = 'BEKERJA' THEN NOW() + INTERVAL '6 months'
            WHEN NEW.status_baru = 'KULIAH' THEN NOW() + INTERVAL '6 months' 
            WHEN NEW.status_baru = 'BELUM_BEKERJA' THEN NOW() + INTERVAL '1 month'
            ELSE NOW() + INTERVAL '3 months'
        END
    WHERE id = NEW.pengguna_id;
    
    RETURN NEW;
END;
$$;

-- 9. Create trigger for update status
DROP TRIGGER IF EXISTS trigger_update_status_pengguna ON riwayat_status;
CREATE TRIGGER trigger_update_status_pengguna
AFTER INSERT OR UPDATE ON riwayat_status
FOR EACH ROW
WHEN (NEW.tanggal_berakhir IS NULL)
EXECUTE FUNCTION update_pengguna_status();

-- 10. Create function to end previous active status
CREATE OR REPLACE FUNCTION end_previous_active_status()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE riwayat_status
    SET tanggal_berakhir = NEW.tanggal_mulai - INTERVAL '1 day'
    WHERE pengguna_id = NEW.pengguna_id 
      AND tanggal_berakhir IS NULL 
      AND id != NEW.id;
    
    RETURN NEW;
END;
$$;

-- 11. Create trigger for end previous status
DROP TRIGGER IF EXISTS trigger_end_previous_status ON riwayat_status;
CREATE TRIGGER trigger_end_previous_status
BEFORE INSERT ON riwayat_status
FOR EACH ROW
EXECUTE FUNCTION end_previous_active_status();

-- 12. Create views for reporting
CREATE OR REPLACE VIEW view_status_summary AS
SELECT 
    COALESCE(angkatan, 0) AS angkatan,
    COALESCE(jurusan, 'Tidak Diketahui') AS jurusan,
    COALESCE(status_saat_ini, 'MASIH_SEKOLAH'::status_aktif) AS status_saat_ini,
    COUNT(*) AS jumlah_siswa
FROM pengguna
WHERE peran IN ('SISWA', 'ALUMNI')
GROUP BY angkatan, jurusan, status_saat_ini
ORDER BY angkatan DESC, jurusan, status_saat_ini;

-- 13. Create view for tracer study (simplified version without lamaran/bookmark dependency)
CREATE OR REPLACE VIEW view_tracer_study AS
SELECT 
    p.id AS alumni_id,
    p.nama_lengkap,
    p.angkatan,
    p.jurusan,
    p.status_saat_ini,
    rs.nama_perusahaan,
    rs.posisi,
    rs.nama_universitas,
    rs.jurusan_kuliah,
    rs.tanggal_mulai,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, COALESCE(p.created_at, NOW()))) AS tahun_setelah_lulus
FROM pengguna p
LEFT JOIN riwayat_status rs ON p.id = rs.pengguna_id AND rs.tanggal_berakhir IS NULL
WHERE p.peran = 'ALUMNI'
ORDER BY p.angkatan DESC, p.nama_lengkap;

-- 14. Create view for unemployment report
CREATE OR REPLACE VIEW view_pengangguran_report AS
SELECT 
    COALESCE(p.angkatan, 0) AS angkatan,
    COALESCE(p.jurusan, 'Tidak Diketahui') AS jurusan,
    COUNT(*) AS jumlah_pengangguran,
    STRING_AGG(p.nama_lengkap, ', ' ORDER BY p.nama_lengkap) AS nama_alumni,
    pc.posisi_dicari,
    pc.kesulitan_ditemui
FROM pengguna p
LEFT JOIN pencarian_kerja pc ON p.id = pc.pengguna_id
WHERE p.peran = 'ALUMNI' 
  AND p.status_saat_ini = 'BELUM_BEKERJA'
GROUP BY p.angkatan, p.jurusan, pc.posisi_dicari, pc.kesulitan_ditemui
ORDER BY p.angkatan DESC, jumlah_pengangguran DESC;

-- 15. Enable RLS on new tables
ALTER TABLE riwayat_status ENABLE ROW LEVEL SECURITY;
ALTER TABLE status_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE pencarian_kerja ENABLE ROW LEVEL SECURITY;

-- 16. Create RLS Policies for riwayat_status
DROP POLICY IF EXISTS "Users can view own status history" ON riwayat_status;
CREATE POLICY "Users can view own status history" ON riwayat_status 
    FOR SELECT USING (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE id = pengguna_id)
    );

DROP POLICY IF EXISTS "Users can insert own status" ON riwayat_status;
CREATE POLICY "Users can insert own status" ON riwayat_status 
    FOR INSERT WITH CHECK (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE id = pengguna_id)
    );

DROP POLICY IF EXISTS "Users can update own status" ON riwayat_status;
CREATE POLICY "Users can update own status" ON riwayat_status 
    FOR UPDATE USING (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE id = pengguna_id)
    );

-- 17. Create RLS Policies for status_checkins
DROP POLICY IF EXISTS "Users can view own check-ins" ON status_checkins;
CREATE POLICY "Users can view own check-ins" ON status_checkins 
    FOR SELECT USING (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE id = pengguna_id)
    );

DROP POLICY IF EXISTS "Users can insert own check-ins" ON status_checkins;
CREATE POLICY "Users can insert own check-ins" ON status_checkins 
    FOR INSERT WITH CHECK (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE id = pengguna_id)
    );

DROP POLICY IF EXISTS "Admin can view all check-ins" ON status_checkins;
CREATE POLICY "Admin can view all check-ins" ON status_checkins 
    FOR SELECT USING (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE peran = 'ADMIN')
    );

-- 18. Create RLS Policies for pencarian_kerja
DROP POLICY IF EXISTS "Users can view own job search" ON pencarian_kerja;
CREATE POLICY "Users can view own job search" ON pencarian_kerja 
    FOR SELECT USING (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE id = pengguna_id)
    );

DROP POLICY IF EXISTS "Users can manage own job search" ON pencarian_kerja;
CREATE POLICY "Users can manage own job search" ON pencarian_kerja 
    FOR ALL USING (
        auth.uid() IN (SELECT auth_id FROM pengguna WHERE id = pengguna_id)
    );

-- 19. Create function to get alumni statistics
CREATE OR REPLACE FUNCTION get_alumni_statistik(angkatan_filter INTEGER DEFAULT NULL)
RETURNS TABLE(
    total_alumni BIGINT,
    bekerja BIGINT,
    kuliah BIGINT,
    menganggur BIGINT,
    masih_sekolah BIGINT,
    persentase_kerja NUMERIC,
    persentase_kuliah NUMERIC
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*)::BIGINT AS total_alumni,
        COUNT(*) FILTER (WHERE status_saat_ini = 'BEKERJA')::BIGINT AS bekerja,
        COUNT(*) FILTER (WHERE status_saat_ini = 'KULIAH')::BIGINT AS kuliah,
        COUNT(*) FILTER (WHERE status_saat_ini = 'BELUM_BEKERJA')::BIGINT AS menganggur,
        COUNT(*) FILTER (WHERE status_saat_ini = 'MASIH_SEKOLAH')::BIGINT AS masih_sekolah,
        ROUND(COUNT(*) FILTER (WHERE status_saat_ini = 'BEKERJA') * 100.0 / NULLIF(COUNT(*), 0), 2) AS persentase_kerja,
        ROUND(COUNT(*) FILTER (WHERE status_saat_ini = 'KULIAH') * 100.0 / NULLIF(COUNT(*), 0), 2) AS persentase_kuliah
    FROM pengguna
    WHERE peran = 'ALUMNI'
        AND (angkatan_filter IS NULL OR angkatan = angkatan_filter);
END;
$$;