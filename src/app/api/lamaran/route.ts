import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabaseServer';
import { LamaranRepository } from '@/modules/lamaran/lamaran.repository';
import { LowonganRepository } from '@/modules/lowongan/lowongan.repository';
import { LamaranService } from '@/modules/lamaran/lamaran.service';
import { PenggunaRepository } from '@/modules/pengguna/pengguna.repository';
import { createLamaranSchema } from '@/utils/validator';
import { handleError, AppError } from '@/utils/error-handler';

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new AppError('Unauthorized', 401);
    }

    const body = await req.json();
    const validatedData = createLamaranSchema.parse(body);

    const penggunaRepo = new PenggunaRepository(supabase);
    const profile = await penggunaRepo.findByAuthId(user.id);

    if (!profile) {
      throw new AppError('Profil pengguna tidak ditemukan. Silakan lengkapi profil Anda.', 404);
    }

    const lowonganRepo = new LowonganRepository(supabase);
    const lamaranRepo = new LamaranRepository(supabase);
    const service = new LamaranService(lamaranRepo, lowonganRepo);

    const data = await service.applyLowongan(profile.id, validatedData);

    return NextResponse.json({
      success: true,
      message: 'Berhasil melamar lowongan',
      data,
    }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new AppError('Unauthorized', 401);
    }

    const penggunaRepo = new PenggunaRepository(supabase);
    const profile = await penggunaRepo.findByAuthId(user.id);

    if (!profile) {
      throw new AppError('Profil tidak ditemukan', 404);
    }

    const lowonganRepo = new LowonganRepository(supabase);
    const lamaranRepo = new LamaranRepository(supabase);
    const service = new LamaranService(lamaranRepo, lowonganRepo);

    const data = await service.getMyLamaran(profile.id);

    return NextResponse.json({
      success: true,
      message: 'Berhasil mengambil data lamaran',
      data,
    });
  } catch (error) {
    return handleError(error);
  }
}
