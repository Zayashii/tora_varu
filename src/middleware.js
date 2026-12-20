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

// Арга зүй, Оношилгоо хуудсууд «Үйлчилгээ»-нд нэгдсэн (2026-12-20). Хуучин холбоосууд эвдрэхгүй.
const MERGED = { '/approach': '/services', '/diagnostic': '/services#diagnostic' };

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  const en = path.startsWith('/en/');
  const merged = MERGED[en ? path.slice(3) : path];
  if (merged) {
    const [p, hash] = merged.split('#');
    const url = request.nextUrl.clone();
    url.pathname = en ? `/en${p}` : p;
    url.search = '';
    url.hash = hash ? `#${hash}` : '';
    return NextResponse.redirect(url, 308);
  }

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
