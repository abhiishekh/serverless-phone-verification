import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const token =
    req.cookies.get('token')?.value;

  const isAuthPage =
    req.nextUrl.pathname === '/login' ||
    req.nextUrl.pathname === '/register';

  const isDashboardPage =
    req.nextUrl.pathname.startsWith(
      '/dashboard'
    );

  /*
    If user is NOT logged in
    and trying dashboard
  */

  if (!token && isDashboardPage) {
    return NextResponse.redirect(
      new URL('/login', req.url)
    );
  }

  /*
    If user IS logged in
    and trying auth pages
  */

  if (token && isAuthPage) {
    return NextResponse.redirect(
      new URL('/dashboard', req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/login',
    '/register',
  ],
};