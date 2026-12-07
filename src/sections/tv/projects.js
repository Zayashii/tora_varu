import PropTypes from 'prop-types';
import Link from 'next/link';

import { href } from './nav';

// ----------------------------------------------------------------------
// Нүүр хуудасны "Хөгжүүлж буй төслүүд" хэсэг. Төсөл нэмэх, засах бол PROJECTS-ийг өөрчилнө.
// Зураг: public/projects/<slug>.jpg (сайтын эхний дэлгэц, 16:10 харьцаа)

const PROJECTS = [
  {
    slug: 'khurgan-zeel',
    title: 'KHURGAN ZEEL',
    url: 'https://www.khurganzeel.mn/',
    domain: 'khurganzeel.mn',
    mn: { tag: 'Бичил санхүү', desc: 'Бичил санхүүгийн байгууллага, ломбард, ББСБ-д зориулсан зээлийн систем.' },
    en: { tag: 'Microfinance', desc: 'A lending system for microfinance institutions, pawnshops and non-bank lenders.' },
  },
  {
    slug: 'ultimate',
    title: 'ULTIMATE OTC',
    url: 'https://ultimate.mn/en/',
    domain: 'ultimate.mn',
    mn: { tag: 'ERP систем', desc: 'Худалдаа, үйлдвэрлэлийн байгууллагад зориулсан Order to Cash ERP систем.' },
    en: { tag: 'ERP system', desc: 'An Order to Cash ERP system for trading and manufacturing companies.' },
  },
  {
    slug: 'vivid-mongolia',
    title: 'VIVID MONGOLIA',
    url: 'https://www.vividmongolia.com/',
    domain: 'vividmongolia.com',
    mn: { tag: 'Аялал жуулчлал', desc: 'Монгол орны дотоод аяллыг хайж, захиалах аяллын вэб сайт.' },
    en: { tag: 'Travel', desc: 'A travel website for finding and booking tours across Mongolia.' },
  },
  {
    slug: 'carely-mongolia',
    title: 'CARELY MONGOLIA',
    url: 'https://www.carelymongolia.com/login',
    domain: 'carelymongolia.com',
    mn: { tag: 'Эрүүл мэнд', desc: 'Эрүүл мэндийн зөвлөх, дасгалжуулагчдад зориулсан систем.' },
    en: { tag: 'Healthcare', desc: 'A system for health advisors and coaches.' },
  },
  {
    slug: 'brothers-team',
    title: 'BROTHERS TEAM',
    url: 'https://brothersteam.mn/',
    domain: 'brothersteam.mn',
    mn: { tag: 'Спорт', desc: 'Сагсан бөмбөгийн багийн танилцуулга вэб, тасалбар борлуулах систем, даалгаврын программ, тоглолтын скаутын систем.' },
    en: { tag: 'Sports', desc: 'A basketball team website with ticket sales, a task management app and a game scouting system.' },
  },
  {
    slug: 'e-admin',
    title: 'E-ADMIN',
    url: 'https://www.e-admin.site/login',
    domain: 'e-admin.site',
    mn: { tag: 'Цахим худалдаа', desc: 'Facebook пэйжийн худалдааг бараа материалын системтэй холбож, чатботоор худалдаа хийх боломж олгодог систем.' },
    en: { tag: 'E-commerce', desc: 'Connects Facebook page sales to inventory management and lets customers buy through a chatbot.' },
  },
];

const T = {
  mn: {
    title: 'Хөгжүүлж буй төслүүд',
    all: 'Бүх төслийг үзэх',
    shot: 'сайтын нүүр хуудас',
    visit: 'Сайт руу орох',
    newTab: '(шинэ цонхонд нээгдэнэ)',
  },
  en: {
    title: 'Projects in development',
    all: 'See all projects',
    shot: 'website home page',
    visit: 'Visit website',
    newTab: '(opens in a new tab)',
  },
};

export default function Projects({ lang = 'mn' }) {
  const t = T[lang] || T.mn;
  return (
    <section className="sec pj" aria-labelledby="pj-title">
      <div className="wrap">
        <div className="stack-m pj-head">
          <h2 id="pj-title" className="pj-title">
            {t.title}
          </h2>
          <Link href={href(lang, '/work')} className="pj-all">
            {t.all}
          </Link>
        </div>

        <ul className="cols2 pj-grid">
          {PROJECTS.map((p) => {
            const c = p[lang];
            return (
              <li key={p.slug}>
                <a className="pj-card" href={p.url} target="_blank" rel="noopener noreferrer">
                  <span className="pj-frame">
                    <span className="pj-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span className="pj-url">{p.domain}</span>
                    </span>
                    <span className="pj-shot">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/projects/${p.slug}.jpg`} alt={`${p.title} — ${t.shot}`} width="800" height="500" loading="lazy" decoding="async" />
                    </span>
                  </span>
                  <span className="pj-body">
                    <span className="pj-tag">{c.tag}</span>
                    <span className="pj-name">{p.title}</span>
                    <span className="pj-desc">{c.desc}</span>
                    <span className="pj-visit">
                      {t.visit}
                      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                        <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="tv-sr"> {t.newTab}</span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

Projects.propTypes = {
  lang: PropTypes.oneOf(['mn', 'en']),
};
