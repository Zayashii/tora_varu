'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { NAV } from './nav';
import { Logo } from './logo';

// ----------------------------------------------------------------------

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header style={{ fontFamily: 'var(--tv-sans)', background: '#ffffff', borderBottom: '1px solid #d6dce6', color: '#0d1b2a', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(20px, 4vw, 48px)', boxSizing: 'border-box', minHeight: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#0d1b2a', fontFamily: 'var(--tv-serif)', fontWeight: 600, fontSize: '21px', whiteSpace: 'nowrap' }}>
          <Logo width={26} height={30} />
          Тора Вару
        </Link>

        <nav className="hnav" aria-label="Үндсэн цэс" style={{ display: 'flex', alignItems: 'center', gap: '26px', fontSize: '15px', fontWeight: 500 }}>
          {NAV.map((item) => {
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
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link className="hcta" href="/contact" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '40px', padding: '0 16px', borderRadius: '6px', background: '#173b6c', color: '#ffffff', fontWeight: 600, fontSize: '14.5px', textDecoration: 'none', whiteSpace: 'nowrap' }}>
            Уулзалт товлох
          </Link>
          <div role="group" aria-label="Хэл сонгох" style={{ display: 'inline-flex', padding: '3px', border: '1px solid #d6dce6', borderRadius: '6px' }}>
            <button type="button" aria-pressed="true" style={{ minWidth: '38px', minHeight: '30px', border: 0, borderRadius: '4px', background: '#0d1b2a', color: '#ffffff', font: '600 13px var(--tv-sans)' }}>MN</button>
            <button type="button" aria-pressed="false" aria-disabled="true" title="Англи хувилбар удахгүй" style={{ minWidth: '38px', minHeight: '30px', border: 0, borderRadius: '4px', background: 'transparent', color: '#586477', font: '600 13px var(--tv-sans)', cursor: 'not-allowed' }}>EN</button>
          </div>
          <button
            className="hmenu"
            type="button"
            aria-expanded={open}
            aria-controls="tv-mobile-nav"
            aria-label={open ? 'Цэс хаах' : 'Цэс нээх'}
            onClick={() => setOpen((v) => !v)}
            style={{ alignItems: 'center', minHeight: '40px', padding: '0 14px', border: '1.5px solid #0d1b2a', borderRadius: '6px', background: 'transparent', color: '#0d1b2a', font: '600 14px var(--tv-sans)', cursor: 'pointer' }}
          >
            {open ? 'Хаах' : 'Цэс'}
          </button>
        </div>
      </div>

      {open && (
        <nav id="tv-mobile-nav" className="hmobile" aria-label="Гар утасны цэс" style={{ borderTop: '1px solid #d6dce6', background: '#ffffff' }}>
          <ul style={{ listStyle: 'none', margin: 0, padding: '8px clamp(20px, 4vw, 48px) 16px' }}>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  style={{ display: 'block', padding: '14px 0', borderBottom: '1px solid #eceff4', color: pathname === item.href ? '#173b6c' : '#0d1b2a', fontWeight: pathname === item.href ? 600 : 500, textDecoration: 'none', fontSize: '16px' }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" style={{ display: 'block', padding: '14px 0', color: '#173b6c', fontWeight: 600, textDecoration: 'none', fontSize: '16px' }}>
                Холбоо барих
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
