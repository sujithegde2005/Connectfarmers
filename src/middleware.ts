import { NextResponse, type NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';
import { STATIC_LEGACY_REDIRECTS } from './lib/redirects';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Legacy ConnectFarmer 301 Redirect Check
  const staticRedirect = STATIC_LEGACY_REDIRECTS[pathname];
  if (staticRedirect) {
    const targetUrl = new URL(staticRedirect, request.url);
    return NextResponse.redirect(targetUrl, { status: 301 });
  }

  // 2. Protected Routes RBAC Authorization Check
  const token = request.cookies.get('cf_session')?.value;
  const user = token ? verifyToken(token) : null;

  // Admin Routes Guard
  if (pathname.startsWith('/admin')) {
    if (!user || user.role !== 'ADMIN') {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Farmer Routes Guard
  if (pathname.startsWith('/farmer')) {
    if (!user || (user.role !== 'FARMER' && user.role !== 'ADMIN')) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Customer Account Routes Guard
  if (pathname.startsWith('/account') || pathname.startsWith('/orders') || pathname.startsWith('/checkout')) {
    if (!user) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/farmer/:path*',
    '/account/:path*',
    '/orders/:path*',
    '/checkout',
    '/((?:[^/]+/)*[^/]+\\.php)',
  ],
};
