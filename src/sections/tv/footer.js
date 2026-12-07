import Link from 'next/link';

import { Logo } from './logo';

// ----------------------------------------------------------------------

const head = { margin: '0 0 12px', color: '#ffffff', fontWeight: 600 };
const list = { margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: '8px' };

export default function Footer() {
  return (
    <footer className="fl" style={{ fontFamily: 'var(--tv-sans)', background: '#0d1b2a', color: 'rgba(233,237,243,0.72)', fontSize: '15px', lineHeight: 1.6 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px clamp(20px, 4vw, 48px) 0', boxSizing: 'border-box' }}>
        <div className="fcols" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '40px' }}>
          <div>
            <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px', color: '#ffffff', fontFamily: 'var(--tv-serif)', fontWeight: 600, fontSize: '21px' }}>
              <Logo width={24} height={28} main="#ffffff" side="#8ea4cc" />
              Тора Вару
            </p>
            <p style={{ margin: '14px 0 0', maxWidth: '28ch' }}>Стратеги, менежмент, дижитал шилжилтийн зөвлөх агентлаг.</p>
          </div>
          <div>
            <p style={head}>Үйлчилгээ</p>
            <ul style={list}>
              <li><Link href="/diagnostic">Системийн оношилгоо</Link></li>
              <li><Link href="/services">Стратегийн зөвлөгөө</Link></li>
              <li><Link href="/services">Бизнес процесс</Link></li>
              <li><Link href="/services">Дижитал шилжилт</Link></li>
            </ul>
          </div>
          <div>
            <p style={head}>Компани</p>
            <ul style={list}>
              <li><Link href="/approach">Арга зүй</Link></li>
              <li><Link href="/team">Баг</Link></li>
              <li><Link href="/work">Төслүүд</Link></li>
              <li><Link href="/pricing">Үнэ</Link></li>
            </ul>
          </div>
          <div>
            <p style={head}>Холбоо барих</p>
            <p style={{ margin: 0 }}>Улаанбаатар, Сүхбаатар дүүрэг, 2-р хороо, Усны гудамж, Гаруда бизнес төв, 5 давхар, 506 тоот</p>
            <p style={{ margin: '10px 0 0' }}>
              <a href="tel:+97699954236">9995 4236</a>, <a href="tel:+97680037040">8003 7040</a>
            </p>
            <p style={{ margin: '4px 0 0' }}>
              <a href="mailto:munkhzaya@toravaru.mn">munkhzaya@toravaru.mn</a>
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginTop: '56px', padding: '24px 0 28px', borderTop: '1px solid rgba(255,255,255,0.12)', fontSize: '14px' }}>
          <span>© {new Date().getFullYear()} Тора Вару ХХК</span>
          <span>MN | EN</span>
        </div>
      </div>
    </footer>
  );
}
