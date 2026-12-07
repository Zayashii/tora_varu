import PropTypes from 'prop-types';

import Header from './header';
import Footer from './footer';

import './tv.css';

// ----------------------------------------------------------------------
// Шинэ сайтын нийтлэг хүрээ: толгой + агуулга + хөл. lang: 'mn' | 'en'

export default function SiteShell({ children, lang = 'mn' }) {
  return (
    <div className="tv" lang={lang}>
      {/* Onest үндсэн layout-д ачаалагдсан; гарчгийн serif фонтыг энд нэмнэ */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap"
      />
      <a className="tv-skip" href="#tv-main">
        {lang === 'en' ? 'Skip to content' : 'Агуулга руу шилжих'}
      </a>
      <Header />
      <main id="tv-main">{children}</main>
      <Footer lang={lang} />
    </div>
  );
}

SiteShell.propTypes = {
  children: PropTypes.node,
  lang: PropTypes.oneOf(['mn', 'en']),
};
