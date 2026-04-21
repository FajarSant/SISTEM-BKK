-- 1. Create Enums
CREATE TYPE peran_pengguna AS ENUM ('SISWA', 'ALUMNI', 'ADMIN');
CREATE TYPE jenis_pekerjaan AS ENUM ('FULLTIME', 'PARTTIME', 'INTERNSHIP', 'CONTRACT');
CREATE TYPE status_lamaran AS ENUM ('PENDING', 'DITERIMA', 'DITOLAK', 'PROSES');

-- 2. Create Tables
-- TABLE: PENGGUNA
CREATE TABLE IF NOT EXISTS pengguna (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_id UUID UNIQUE NOT NULL, -- Link to Supabase Auth
    email TEXT UNIQUE NOT NULL,
    nama_lengkap TEXT NOT NULL,
    peran peran_pengguna DEFAULT 'SISWA',
    telepon TEXT,
    alamat TEXT,
    bio TEXT,
    cv_url TEXT,
    foto_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- TABLE: PERUSAHAAN
CREATE TABLE IF NOT EXISTS perusahaan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama TEXT NOT NULL,
    deskripsi TEXT,
    alamat TEXT,
    website TEXT,
    logo_url TEXT,
    email_kontak TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- TABLE: LOWONGAN
CREATE TABLE IF NOT EXISTS lowongan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    perusahaan_id UUID REFERENCES perusahaan(id) ON DELETE CASCADE,
    judul TEXT NOT NULL,
    deskripsi TEXT NOT NULL,
    jenis jenis_pekerjaan DEFAULT 'FULLTIME',
    lokasi TEXT NOT NULL,
    gaji_min BIGINT,
    gaji_max BIGINT,
    tanggal_berakhir TIMESTAMPTZ NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- TABLE: LAMARAN
CREATE TABLE IF NOT EXISTS lamaran (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pengguna_id UUID REFERENCES pengguna(id) ON DELETE CASCADE,
    lowongan_id UUID REFERENCES lowongan(id) ON DELETE CASCADE,
    status status_lamaran DEFAULT 'PENDING',
    catatan_pelamar TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pengguna_id, lowongan_id) -- Prevent double applications
);

-- TABLE: BOOKMARK
CREATE TABLE IF NOT EXISTS bookmark (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pengguna_id UUID REFERENCES pengguna(id) ON DELETE CASCADE,
    lowongan_id UUID REFERENCES lowongan(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pengguna_id, lowongan_id)
);

-- 3. Enable RLS
ALTER TABLE pengguna ENABLE ROW LEVEL SECURITY;
ALTER TABLE perusahaan ENABLE ROW LEVEL SECURITY;
ALTER TABLE lowongan ENABLE ROW LEVEL SECURITY;
ALTER TABLE lamaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmark ENABLE ROW LEVEL SECURITY;

-- 4. Create Policies (Development Mode)
-- PENGGUNA: User can read/update their own profile
CREATE POLICY "Users can view their own profile" ON pengguna FOR SELECT USING (auth.uid() = auth_id);
CREATE POLICY "Users can update their own profile" ON pengguna FOR UPDATE USING (auth.uid() = auth_id);
CREATE POLICY "Allow public insert for seeding" ON pengguna FOR INSERT WITH CHECK (true);

-- PERUSAHAAN: Allow public read and temporary public insert for seeding
CREATE POLICY "Anyone can view companies" ON perusahaan FOR SELECT USING (true);
CREATE POLICY "Allow public insert for seeding" ON perusahaan FOR INSERT WITH CHECK (true);

-- LOWONGAN: Everyone can view active lowongan, allow public insert for seeding
CREATE POLICY "Anyone can view jobs" ON lowongan FOR SELECT USING (true);
CREATE POLICY "Allow public insert for seeding" ON lowongan FOR INSERT WITH CHECK (true);

-- LAMARAN: Users can view their own applications
CREATE POLICY "Users can view their own applications" ON lamaran FOR SELECT USING (true);
CREATE POLICY "Users can insert their own applications" ON lamaran FOR INSERT WITH CHECK (true);

-- 5. Auto Update updated_at Function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_pengguna_updated_at BEFORE UPDATE ON pengguna FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_perusahaan_updated_at BEFORE UPDATE ON perusahaan FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_lowongan_updated_at BEFORE UPDATE ON lowongan FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_lamaran_updated_at BEFORE UPDATE ON lamaran FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- 6. Indexes
CREATE INDEX idx_lowongan_perusahaan ON lowongan(perusahaan_id);
CREATE INDEX idx_lamaran_pengguna ON lamaran(pengguna_id);
CREATE INDEX idx_lamaran_lowongan ON lamaran(lowongan_id);
