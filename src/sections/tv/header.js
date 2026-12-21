'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { navItems, href, basePath, langOf } from './nav';
import { Logo } from './logo';

// ----------------------------------------------------------------------

const T = {
  mn: { brand: 'Тора Вару', cta: 'Уулзалт товлох', contact: 'Холбоо барих', nav: 'Үндсэн цэс', mobileNav: 'Гар утасны цэс', langGroup: 'Хэл сонгох', open: 'Цэс нээх', close: 'Цэс хаах', menu: 'Цэс', hide: 'Хаах' },
  en: { brand: 'Tora Varu', cta: 'Book a meeting', contact: 'Contact', nav: 'Main menu', mobileNav: 'Mobile menu', langGroup: 'Choose language', open: 'Open menu', close: 'Close menu', menu: 'Menu', hide: 'Close' },
};

// Цэсний нэрийн хажуудах жижиг тэмдэглэгээ (жишээ нь «Хямдрал»)
const Badge = ({ text }) => (
  <span className="hbadge" style={{ display: 'inline-block', marginLeft: '6px', padding: '2px 7px', borderRadius: '999px', background: '#d2ad6a', color: '#0d1b2a', font: '700 11px/1.4 var(--tv-sans)', letterSpacing: '0.02em', verticalAlign: '2px' }}>
    {text}
  </span>
);

const langBtn = (active) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '38px',
  minHeight: '30px',
  borderRadius: '4px',
  background: active ? '#0d1b2a' : 'transparent',
  color: active ? '#ffffff' : '#586477',
  font: '600 13px var(--tv-sans)',
  textDecoration: 'none',
});

export default function Header() {
  const pathname = usePathname() || '/';
  const lang = langOf(pathname);
  const t = T[lang];
  const base = basePath(pathname);
  const items = navItems(lang);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header style={{ fontFamily: 'var(--tv-sans)', background: '#ffffff', borderBottom: '1px solid #d6dce6', color: '#0d1b2a', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(20px, 4vw, 48px)', boxSizing: 'border-box', minHeight: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
        <Link href={href(lang, '/')} style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#0d1b2a', fontFamily: 'var(--tv-serif)', fontWeight: 600, fontSize: '21px', whiteSpace: 'nowrap' }}>
          <Logo width={26} height={30} />
          {t.brand}
        </Link>

        <nav className="hnav" aria-label={t.nav} style={{ display: 'flex', alignItems: 'center', gap: '26px', fontSize: '15px', fontWeight: 500 }}>
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                style={{
                  color: active ? '#173b6c' : '#0d1b2a',
                  textDecoration: 'none',
                  padding: '24px 0 22px',
                  borderBottom: `2px solid ${active ? '#a9803f' : 'transparent'}`,
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
                {item.badge && <Badge text={item.badge} />}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link className="hcta" href={href(lang, '/contact')} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '40px', padding: '0 16px', borderRadius: '6px', background: '#173b6c', color: '#ffffff', fontWeight: 600, fontSize: '14.5px', textDecoration: 'none', whiteSpace: 'nowrap' }}>
            {t.cta}
          </Link>
          <div role="group" aria-label={t.langGroup} style={{ display: 'inline-flex', padding: '3px', border: '1px solid #d6dce6', borderRadius: '6px' }}>
            <Link href={href('mn', base)} hrefLang="mn" lang="mn" aria-current={lang === 'mn' ? 'true' : undefined} style={langBtn(lang === 'mn')}>
              MN
            </Link>
            <Link href={href('en', base)} hrefLang="en" lang="en" aria-current={lang === 'en' ? 'true' : undefined} style={langBtn(lang === 'en')}>
              EN
            </Link>
          </div>
          <button
            className="hmenu"
            type="button"
            aria-expanded={open}
            aria-controls="tv-mobile-nav"
            aria-label={open ? t.close : t.open}
            onClick={() => setOpen((v) => !v)}
            style={{ alignItems: 'center', minHeight: '40px', padding: '0 14px', border: '1.5px solid #0d1b2a', borderRadius: '6px', background: 'transparent', color: '#0d1b2a', font: '600 14px var(--tv-sans)', cursor: 'pointer' }}
          >
            {open ? t.hide : t.menu}
          </button>
        </div>
      </div>

      {open && (
        <nav id="tv-mobile-nav" className="hmobile" aria-label={t.mobileNav} style={{ borderTop: '1px solid #d6dce6', background: '#ffffff' }}>
          <ul style={{ listStyle: 'none', margin: 0, padding: '8px clamp(20px, 4vw, 48px) 16px' }}>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  style={{ display: 'block', padding: '14px 0', borderBottom: '1px solid #eceff4', color: pathname === item.href ? '#173b6c' : '#0d1b2a', fontWeight: pathname === item.href ? 600 : 500, textDecoration: 'none', fontSize: '16px' }}
                >
                  {item.label}
                  {item.badge && <Badge text={item.badge} />}
                </Link>
              </li>
            ))}
            <li>
              <Link href={href(lang, '/contact')} style={{ display: 'block', padding: '14px 0', color: '#173b6c', fontWeight: 600, textDecoration: 'none', fontSize: '16px' }}>
                {t.contact}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
