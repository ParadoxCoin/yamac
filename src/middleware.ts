import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['tr', 'en', 'ru', 'ar'];
const defaultLocale = 'tr';

function getLocale(request: NextRequest): string {
  // Only respect explicit cookie preference (set when user clicks language switcher)
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && locales.includes(cookieLocale)) {
    return cookieLocale;
  }
  // Always default to Turkish regardless of browser language
  return defaultLocale;
}

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const maxRequests = 60;

  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return false;
  }

  record.count++;
  return record.count > maxRequests;
}

function applySecurityAndRobotsHeaders(request: NextRequest, response: NextResponse): NextResponse {
  const host = request.headers.get('host') || '';
  if (host.endsWith('.vercel.app')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, API routes, and special paths
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/videos') ||
    pathname.startsWith('/fonts') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname.includes('.')
  ) {
    const response = NextResponse.next();
    const host = request.headers.get('host') || '';
    if (host.endsWith('.vercel.app')) {
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    return response;
  }

  // Rate limiting for API routes
  if (pathname.startsWith('/api/booking')) {
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }
  }

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin/login') {
      return NextResponse.next();
    }
    const adminPassword = process.env.ADMIN_PASSWORD || 'parasut2026';
    const adminAuth = request.cookies.get('admin_auth')?.value;
    if (!adminAuth || adminAuth !== adminPassword) {
      const loginUrl = new URL('/admin/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Check if pathname already starts with a supported locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return applySecurityAndRobotsHeaders(request, NextResponse.next());
  }

  // Redirect to locale-prefixed path (permanent 308 for default locale so Google transfers ranking equity to /tr)
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  const hasValidCookie = Boolean(cookieLocale && locales.includes(cookieLocale));
  const locale = getLocale(request);
  const newUrl = request.nextUrl.clone();
  newUrl.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;

  const redirectResponse = NextResponse.redirect(newUrl, hasValidCookie ? 307 : 308);
  if (hasValidCookie) {
    redirectResponse.headers.set('Cache-Control', 'private, no-store');
  }
  return applySecurityAndRobotsHeaders(request, redirectResponse);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)'],
};
