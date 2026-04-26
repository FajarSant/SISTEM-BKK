import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseAdmin';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';
import { handleError, AppError } from '@/utils/error-handler';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!token) throw new AppError('Unauthorized', 401);

    const session = verifySessionToken(token);
    if (!session) throw new AppError('Unauthorized', 401);

    const supabase = createAdminClient();
    const { data: pengguna, error } = await supabase
      .from('pengguna')
      .select('id, nama_lengkap, peran, nisn')
      .eq('id', session.pengguna_id)
      .single();

    if (error) throw error;
    if (!pengguna) throw new AppError('Unauthorized', 401);

    return NextResponse.json({
      success: true,
      message: 'OK',
      data: { pengguna },
    });
  } catch (error) {
    return handleError(error);
  }
}

