import PropTypes from 'prop-types';

import Header from './header';
import Footer from './footer';

import './tv.css';

// ----------------------------------------------------------------------
// Шинэ 8 хуудастай сайтын нийтлэг хүрээ: толгой + агуулга + хөл.

export default function SiteShell({ children }) {
  return (
    <div className="tv">
      {/* Onest үндсэн layout-д ачаалагдсан; гарчгийн serif фонтыг энд нэмнэ */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap"
      />
      <a className="tv-skip" href="#tv-main">Агуулга руу шилжих</a>
      <Header />
      <main id="tv-main">{children}</main>
      <Footer />
    </div>
  );
}

SiteShell.propTypes = {
  children: PropTypes.node,
};
