import PropTypes from 'prop-types';
import Link from 'next/link';

import { Logo } from './logo';
import { href } from './nav';

// ----------------------------------------------------------------------

const T = {
  mn: {
    brand: 'Тора Вару',
    tagline: 'Стратеги, менежмент, дижитал шилжилтийн зөвлөх баг.',
    services: 'Үйлчилгээ',
    servicesLinks: [
      ['/services', 'Стратеги, бизнес модель'],
      ['/services', 'Бизнес процесс'],
      ['/services', 'Систем, цахимжуулалт'],
      ['/services#diagnostic', 'Системийн оношилгоо'],
    ],
    company: 'Компани',
    companyLinks: [
      ['/training', 'Сургалт'],
      ['/team', 'Баг'],
      ['/work', 'Төслүүд'],
      ['/pricing', 'Үнэ'],
    ],
    contact: 'Холбоо барих',
    address: 'Улаанбаатар, Сүхбаатар дүүрэг, 2-р хороо, Усны гудамж, Гаруда бизнес төв, 5 давхар, 506 тоот',
    phones: ['9995 4236', '8003 7040'],
    legal: 'Тора Вару ХХК',
  },
  en: {
    brand: 'Tora Varu',
    tagline: 'A strategy, management and digital transformation consulting team.',
    services: 'Services',
    servicesLinks: [
      ['/services', 'Strategy and business model'],
      ['/services', 'Business process'],
      ['/services', 'Systems and digitalisation'],
      ['/services#diagnostic', 'System diagnostic'],
    ],
    company: 'Company',
    companyLinks: [
      ['/training', 'Training'],
      ['/team', 'Team'],
      ['/work', 'Projects'],
      ['/pricing', 'Pricing'],
    ],
    contact: 'Contact',
    address: 'Room 506, 5th floor, Garuda Business Center, Usnii Street, 2nd khoroo, Sukhbaatar District, Ulaanbaatar, Mongolia',
    phones: ['+976 9995 4236', '+976 8003 7040'],
    legal: 'Tora Varu LLC',
  },
};

const head = { margin: '0 0 12px', color: '#ffffff', fontWeight: 600 };
const list = { margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: '8px' };

export default function Footer({ lang = 'mn' }) {
  const t = T[lang] || T.mn;
  return (
    <footer className="fl" style={{ fontFamily: 'var(--tv-sans)', background: '#0d1b2a', color: 'rgba(233,237,243,0.72)', fontSize: '15px', lineHeight: 1.6 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px clamp(20px, 4vw, 48px) 0', boxSizing: 'border-box' }}>
        <div className="fcols" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '40px' }}>
          <div>
            <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px', color: '#ffffff', fontFamily: 'var(--tv-serif)', fontWeight: 600, fontSize: '21px' }}>
              <Logo width={24} height={28} main="#ffffff" side="#8ea4cc" />
              {t.brand}
            </p>
            <p style={{ margin: '14px 0 0', maxWidth: '28ch' }}>{t.tagline}</p>
          </div>
          <div>
            <p style={head}>{t.services}</p>
            <ul style={list}>
              {t.servicesLinks.map(([path, label]) => (
                <li key={label}>
                  <Link href={href(lang, path)}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p style={head}>{t.company}</p>
            <ul style={list}>
              {t.companyLinks.map(([path, label]) => (
                <li key={label}>
                  <Link href={href(lang, path)}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p style={head}>{t.contact}</p>
            <p style={{ margin: 0 }}>{t.address}</p>
            <p style={{ margin: '10px 0 0' }}>
              <a href="tel:+97699954236">{t.phones[0]}</a>, <a href="tel:+97680037040">{t.phones[1]}</a>
            </p>
            <p style={{ margin: '4px 0 0' }}>
              <a href="mailto:munkhzaya@toravaru.mn">munkhzaya@toravaru.mn</a>
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginTop: '56px', padding: '24px 0 28px', borderTop: '1px solid rgba(255,255,255,0.12)', fontSize: '14px' }}>
          <span>
            © {new Date().getFullYear()} {t.legal}
          </span>
          <span>
            <Link href="/" hrefLang="mn">MN</Link> | <Link href="/en" hrefLang="en">EN</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  lang: PropTypes.oneOf(['mn', 'en']),
};
