import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/session';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    
    if (token) {
      await invalidateSession(token);
    }

    const response = NextResponse.json({
      success: true,
      message: 'Logged out successfully'
    });

    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: '',
      path: '/',
      maxAge: -1, 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    response.cookies.delete('refresh_token');
    
    return response;
    
  } catch (error) {
    console.error('[Logout] Error:', error);
    
    const response = NextResponse.json({
      success: true,
      message: 'Logged out successfully'
    });
    
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: '',
      path: '/',
      maxAge: -1,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });
    
    return response;
  }
}

async function invalidateSession(token: string): Promise<void> {
  try {
    // If you have a sessions table
    // const supabase = createAdminClient();
    // await supabase
    //   .from('sessions')
    //   .update({ is_active: false, revoked_at: new Date().toISOString() })
    //   .eq('token', token);
    
    // await redis.setex(`blacklist:${token}`, 3600, 'revoked');
  } catch (error) {
    console.error('[Logout] Failed to invalidate session:', error);
  }
}

export async function GET(req: NextRequest) {
  const response = NextResponse.redirect(new URL('/login', req.url));
  
  // Clear cookie on redirect - FIXED
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    path: '/',
    maxAge: -1,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
  
  return response;
}