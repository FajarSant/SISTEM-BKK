// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';

// const rateLimit = new Map();
// const RATE_LIMIT_REQUESTS = parseInt(process.env.RATE_LIMIT_REQUESTS || '100');
// const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000');

// function getClientIp(request: NextRequest): string {
//   const forwardedFor = request.headers.get('x-forwarded-for');
//   const realIp = request.headers.get('x-real-ip');
  
//   if (forwardedFor) {
//     return forwardedFor.split(',')[0].trim();
//   }
  
//   if (realIp) {
//     return realIp;
//   }
  
//   return '127.0.0.1';
// }

// function isRateLimited(ip: string): boolean {
//   const now = Date.now();
//   const windowStart = now - RATE_LIMIT_WINDOW_MS;
  
//   const requests = rateLimit.get(ip) || [];
//   const recentRequests = requests.filter((timestamp: number) => timestamp > windowStart);
  
//   if (recentRequests.length >= RATE_LIMIT_REQUESTS) {
//     return true;
//   }
  
//   recentRequests.push(now);
//   rateLimit.set(ip, recentRequests);
  
//   setTimeout(() => {
//     const current = rateLimit.get(ip) || [];
//     const cleaned = current.filter((timestamp: number) => timestamp > Date.now() - RATE_LIMIT_WINDOW_MS);
//     if (cleaned.length === 0) {
//       rateLimit.delete(ip);
//     } else {
//       rateLimit.set(ip, cleaned);
//     }
//   }, RATE_LIMIT_WINDOW_MS);
  
//   return false;
// }

// const securityHeaders = {
//   'X-DNS-Prefetch-Control': 'on',
//   'X-Frame-Options': 'DENY',
//   'X-Content-Type-Options': 'nosniff',
//   'Referrer-Policy': 'strict-origin-when-cross-origin',
//   'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
//   'X-XSS-Protection': '1; mode=block',
// };

// const getSecurityHeaders = (isProduction: boolean) => {
//   const headers = { ...securityHeaders };
  
//   if (isProduction) {
//     Object.assign(headers, {
//       'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
//     });
//   }
  
//   return headers;
// };

// export async function middleware(request: NextRequest) {
//   const response = NextResponse.next();
//   const isProduction = process.env.NODE_ENV === 'production';
  
//   const headers = getSecurityHeaders(isProduction);
//   Object.entries(headers).forEach(([key, value]) => {
//     response.headers.set(key, value);
//   });
  
//   if (request.nextUrl.pathname.startsWith('/api/')) {
//     const ip = getClientIp(request);
//     if (isRateLimited(ip)) {
//       return new NextResponse(JSON.stringify({ 
//         error: 'Too Many Requests',
//         message: 'Anda terlalu banyak request. Silakan coba lagi nanti.'
//       }), { 
//         status: 429,
//         headers: {
//           'Content-Type': 'application/json',
//           'Retry-After': '60'
//         }
//       });
//     }
//   }
  
//   const token = request.cookies.get('token')?.value;
//   const { pathname } = request.nextUrl;
  
//   const publicRoutes = [
//     '/',
//     '/login',
//     '/register',
//     '/lowongan',
//     '/perusahaan',
//     '/tentang',
//     '/api/auth/login',
//     '/api/auth/register',
//     '/api/lowongan',
//     '/api/perusahaan',
//   ];
  
//   const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));
  
//   const isStaticAsset = pathname.includes('/_next') || 
//                         pathname.includes('/favicon.ico') ||
//                         pathname.match(/\.(png|jpg|jpeg|gif|svg|webp|ico)$/);
  
//   if (!isPublicRoute && !isStaticAsset && !token) {
//     const loginUrl = new URL('/login', request.url);
//     loginUrl.searchParams.set('redirect', pathname);
//     return NextResponse.redirect(loginUrl);
//   }
  
//   const adminRoutes = ['/admin', '/dashboard/admin'];
//   const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route));
  
//   if (isAdminRoute && token) {
//     const userRole = request.cookies.get('role')?.value;
    
//     if (userRole !== 'admin') {
//       return NextResponse.redirect(new URL('/', request.url));
//     }
//   }
  
//   const authRoutes = ['/login', '/register'];
//   const isAuthRoute = authRoutes.some(route => pathname === route);
  
//   if (isAuthRoute && token) {
//     return NextResponse.redirect(new URL('/dashboard', request.url));
//   }
  
//   return response;
// }

// export const config = {
//   matcher: [
//     /*
//      * Match all request paths except:
//      * - _next/static (static files)
//      * - _next/image (image optimization files)
//      * - favicon.ico (favicon file)
//      * - public folder files (images, fonts, etc.)
//      */
//     '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico)$).*)',
//   ],
// };