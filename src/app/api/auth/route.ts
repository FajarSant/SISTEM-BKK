import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabaseServer';
import { PenggunaRepository } from '@/modules/pengguna/pengguna.repository';
import { PenggunaService } from '@/modules/pengguna/pengguna.service';
import { handleError, AppError } from '@/utils/error-handler';

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new AppError('Unauthorized', 401);
    }

    const body = await req.json();
    
    const repo = new PenggunaRepository(supabase);
    const service = new PenggunaService(repo);

    // Sync profile with Supabase User data
    const profile = await service.syncProfile({
      auth_id: user.id,
      email: user.email!,
      nama_lengkap: body.nama_lengkap || user.user_metadata.full_name || 'User',
      peran: body.peran || 'SISWA',
    });

    return NextResponse.json({
      success: true,
      message: 'Profile synced successfully',
      data: profile,
    });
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

    const repo = new PenggunaRepository(supabase);
    const service = new PenggunaService(repo);

    const profile = await service.getProfile(user.id);

    return NextResponse.json({
      success: true,
      message: 'Profile fetched successfully',
      data: profile,
    });
  } catch (error) {
    return handleError(error);
  }
}
