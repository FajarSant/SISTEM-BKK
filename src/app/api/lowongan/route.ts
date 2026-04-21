import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabaseServer';
import { LowonganRepository } from '@/modules/lowongan/lowongan.repository';
import { LowonganService } from '@/modules/lowongan/lowongan.service';
import { lowonganFilterSchema } from '@/utils/validator';
import { handleError } from '@/utils/error-handler';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const filterData = {
      jenis: searchParams.get('jenis') || undefined,
      is_active: searchParams.get('is_active') || undefined,
      exclude_expired: searchParams.get('exclude_expired') || undefined,
    };

    const validatedFilter = lowonganFilterSchema.parse(filterData);

    const supabase = await createClient();
    const repo = new LowonganRepository(supabase);
    const service = new LowonganService(repo);

    const data = await service.getFilteredLowongan(validatedFilter);

    return NextResponse.json({
      success: true,
      message: 'Successfully fetched lowongan',
      data,
    });
  } catch (error) {
    return handleError(error);
  }
}
