// Сайтын үндсэн цэс ба хэлний туслах функцууд. Толгой, хөл хоёулаа ашиглана.

const NAV_ITEMS = [
  { path: '/approach', mn: 'Арга зүй', en: 'Approach' },
  { path: '/diagnostic', mn: 'Системийн оношилгоо', en: 'System diagnostic' },
  { path: '/services', mn: 'Үйлчилгээ', en: 'Services' },
  { path: '/team', mn: 'Баг', en: 'Team' },
  { path: '/work', mn: 'Төслүүд', en: 'Projects' },
  { path: '/training', mn: 'Сургалт', en: 'Training' },
  { path: '/pricing', mn: 'Үнэ', en: 'Pricing' },
];

/** Хэлний угтвартай зам: href('en', '/pricing') -> '/en/pricing', href('en', '/') -> '/en' */
export function href(lang, path) {
  if (lang !== 'en') return path;
  return path === '/' ? '/en' : `/en${path}`;
}

/** '/en/pricing' -> '/pricing', '/en' -> '/' */
export function basePath(pathname) {
  if (!pathname) return '/';
  if (pathname === '/en') return '/';
  return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}

export function langOf(pathname) {
  return pathname === '/en' || (pathname || '').startsWith('/en/') ? 'en' : 'mn';
}

export function navItems(lang) {
  return NAV_ITEMS.map((item) => ({ href: href(lang, item.path), label: item[lang] }));
}
