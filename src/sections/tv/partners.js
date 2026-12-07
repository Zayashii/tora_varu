import PropTypes from 'prop-types';

// ----------------------------------------------------------------------
// Нүүр хуудасны "Түнш байгууллагууд" хэсэг: зүүн тийш урсдаг картууд.
// Түнш нэмэх, засах бол PARTNERS-ийг өөрчилнө. Лого: public/partners/<slug>.png
// logoH: логоны харагдах өндөр (px). Өргөн үгэн лого (APU) нам өндөртэй байна.

const PARTNERS = [
  {
    slug: 'bichil-globus',
    url: 'https://www.bichilglobus.mn/',
    domain: 'bichilglobus.mn',
    logoH: 34,
    mn: { name: 'Бичил Глобус', work: 'ББСБ-ийн 5 жилийн стратеги хэрэгжүүлсэн' },
    en: { name: 'Bichil Globus', work: 'Implemented the NBFI’s five-year strategy' },
  },
  {
    slug: 'apu',
    url: 'https://www.apu.mn/',
    domain: 'apu.mn',
    logoH: 22,
    mn: { name: 'АПУ ХК', work: 'OTC буюу Order to Cash ERP систем нэвтрүүлсэн' },
    en: { name: 'APU JSC', work: 'Implemented an OTC (Order to Cash) ERP system' },
  },
  {
    slug: 'talkh-chikher',
    url: 'https://talkh-chikher.mn/en',
    domain: 'talkh-chikher.mn',
    logoH: 46,
    mn: { name: 'Талх Чихэр ХК', work: 'OTC буюу Order to Cash ERP систем нэвтрүүлсэн' },
    en: { name: 'Talkh Chikher JSC', work: 'Implemented an OTC (Order to Cash) ERP system' },
  },
  {
    slug: 'sono',
    url: 'https://sono.mn/',
    domain: 'sono.mn',
    logoH: 34,
    mn: { name: 'Соно Финтек ББСБ', work: 'Монголын анхдагч финтек системийг үүсгэн байгуулсан' },
    en: { name: 'Sono Fintech NBFI', work: 'Founded one of Mongolia’s pioneering fintech systems' },
  },
  {
    slug: 'khurgan-zeel',
    url: 'https://khurganzeel.mn/',
    domain: 'khurganzeel.mn',
    logoH: 48,
    mn: { name: 'Хурган Зээл систем', work: 'Бичил санхүүгийн байгууллагад зориулсан анхны үнэгүй систем' },
    en: { name: 'Khurgan Zeel system', work: 'The first free system built for microfinance institutions' },
  },
  {
    slug: 'masu',
    url: 'https://masu.mn/',
    domain: 'masu.mn',
    logoH: 34,
    mn: { name: 'МАСУ кассын программ', work: 'Жижиг бизнест анхны үнэгүй кассын программыг санал болгосон' },
    en: { name: 'MASU point-of-sale software', work: 'Offered small businesses the first free point-of-sale software' },
  },
];

const T = {
  mn: {
    eyebrow: 'Хамтран ажилласан',
    title: 'Түнш байгууллагууд',
    lead: 'Карт дээр дарж тухайн байгууллагын сайтад зочилно уу. Хулганаа дээр нь аваачихад урсгал зогсоно.',
    region: 'Түнш байгууллагууд',
    newTab: '(шинэ цонхонд нээгдэнэ)',
    logo: 'лого',
  },
  en: {
    eyebrow: 'Worked with',
    title: 'Partner organisations',
    lead: 'Click a card to visit the organisation’s website. Hover over the cards to pause the scrolling.',
    region: 'Partner organisations',
    newTab: '(opens in a new tab)',
    logo: 'logo',
  },
};

function Card({ p, lang, hidden }) {
  const t = T[lang];
  const c = p[lang];
  return (
    <li>
      <a className="pm-card" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
        <span className="pm-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/partners/${p.slug}.png`} alt={hidden ? '' : `${c.name} ${t.logo}`} style={{ height: `${p.logoH}px` }} loading="lazy" decoding="async" />
        </span>
        <span className="pm-name">
          {c.name}
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="pm-work">{c.work}</span>
        <span className="pm-domain">
          {p.domain}
          {!hidden && <span className="tv-sr"> {t.newTab}</span>}
        </span>
      </a>
    </li>
  );
}

Card.propTypes = {
  p: PropTypes.object,
  lang: PropTypes.oneOf(['mn', 'en']),
  hidden: PropTypes.bool,
};

export default function Partners({ lang = 'mn' }) {
  const t = T[lang] || T.mn;
  return (
    <section className="pm" aria-labelledby="pm-title">
      <div className="wrap pm-head">
        <div>
          <p className="pm-eyebrow">{t.eyebrow}</p>
          <h2 id="pm-title" className="pm-title">
            {t.title}
          </h2>
        </div>
        <p className="pm-lead">{t.lead}</p>
      </div>

      <div className="pm-viewport" role="region" aria-label={t.region}>
        <div className="pm-track">
          <ul className="pm-list">
            {PARTNERS.map((p) => (
              <Card key={p.slug} p={p} lang={lang} />
            ))}
          </ul>
          {/* Тасралтгүй урсгалд зориулсан давхар хуулбар — уншигч, Tab-д харагдахгүй */}
          <ul className="pm-list pm-dup" aria-hidden="true">
            {PARTNERS.map((p) => (
              <Card key={p.slug} p={p} lang={lang} hidden />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

Partners.propTypes = {
  lang: PropTypes.oneOf(['mn', 'en']),
};
