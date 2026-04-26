// app/api/debug/cookie/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/session';

export async function GET(req: NextRequest) {
  const allCookies = req.cookies.getAll();
  
  return NextResponse.json({
    success: true,
    cookies: allCookies.map(c => ({
      name: c.name,
      value: c.value ? `${c.value.substring(0, 30)}...` : 'empty',
    })),
    sessionCookieExists: !!req.cookies.get(SESSION_COOKIE_NAME)?.value,
    sessionCookieName: SESSION_COOKIE_NAME,
  });
}