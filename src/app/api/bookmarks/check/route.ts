// app/api/bookmarks/check/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/session';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized', isBookmarked: false },
        { status: 401 }
      );
    }

    const session = verifySessionToken(token);
    
    if (!session?.pengguna_id) {
      return NextResponse.json(
        { success: false, message: 'Invalid session', isBookmarked: false },
        { status: 401 }
      );
    }

    const url = new URL(req.url);
    const lowonganId = url.searchParams.get('lowongan_id');

    if (!lowonganId) {
      return NextResponse.json(
        { success: false, message: 'lowongan_id is required', isBookmarked: false },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from('saved_jobs')
      .select('id')
      .eq('pengguna_id', session.pengguna_id)
      .eq('lowongan_id', lowonganId)
      .maybeSingle();

    if (error) {
      console.error('Error checking bookmark:', error);
      return NextResponse.json(
        { success: false, message: 'Failed to check bookmark', isBookmarked: false },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      isBookmarked: !!data,
      bookmarkId: data?.id || null,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error', isBookmarked: false },
      { status: 500 }
    );
  }
}