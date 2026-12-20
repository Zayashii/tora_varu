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
  '/training',
  '/contact',
]);

// Англи хувилбар: /en ба /en/<дээрх зам>
const isPublic = (path) =>
  PUBLIC_ROUTES.has(path) || path === '/en' || (path.startsWith('/en/') && PUBLIC_ROUTES.has(path.slice(3)));

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (
    isPublic(path) ||
    path === '/admin' ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = path === '/en' || path.startsWith('/en/') ? '/en' : '/';
  url.search = '';
  return NextResponse.redirect(url);
}

export const config = {
  matcher: '/:path*',
};
