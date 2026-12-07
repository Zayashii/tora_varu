import { NextResponse } from 'next/server';

// Олон нийтэд нээлттэй хуудсууд. Бусад (хуучин загварын dashboard гэх мэт)
// замуудыг нүүр хуудас руу шилжүүлнэ.
const PUBLIC_ROUTES = new Set([
  '/',
  '/approach',
  '/diagnostic',
  '/services',
  '/team',
  '/work',
  '/pricing',
  '/contact',
]);

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (
    PUBLIC_ROUTES.has(path) ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = '/';
  url.search = '';
  return NextResponse.redirect(url);
}

export const config = {
  matcher: '/:path*',
};
