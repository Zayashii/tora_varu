'use client';

import { useState } from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';

import { href } from './nav';

// ----------------------------------------------------------------------
// Төслүүд хуудас (/work, /en/work). Төсөл нэмэх, засах бол FEATURED, PROJECTS-ийг өөрчилнө.
// media: 'shot' → public/projects/<img>.jpg (сайтын зураг), 'logo' → public/partners/<img>.png

const FEATURED = {
  url: 'https://www.khurganzeel.mn/',
  domain: 'khurganzeel.mn',
  img: 'khurgan-zeel',
  title: 'KHURGAN ZEEL',
  year: '2025',
  mn: {
    sector: 'Бичил санхүү',
    desc: 'Ломбард, ББСБ, бичил санхүүгийн байгууллагад зориулсан анхны үнэгүй зээлийн систем.',
    problem: 'Бичил санхүүгийн байгууллагууд зээлийн системдээ сар бүр өндөр төлбөр төлдөг.',
    solution: 'Салбар, харилцагч, барьцааны тоо хязгааргүй, үнэгүй систем. Хуучин системээс 2 цагт шилжинэ.',
    result: 'ББСБ болон ломбардыг холбосон зээлийн эх үүсвэр бий болгосон.',
    role: 'Бизнес модель, процесс, системийн шаардлага, хөгжүүлэлт',
  },
  en: {
    sector: 'Microfinance',
    desc: 'The first free lending system for pawnshops, non-bank lenders and microfinance institutions.',
    problem: 'Microfinance institutions pay high monthly fees for their lending systems.',
    solution: 'A free system with unlimited branches, customers and collateral. Migration from an old system takes two hours.',
    result: 'Created a lending funding source connecting non-bank lenders and pawnshops.',
    role: 'Business model, processes, system requirements, development',
  },
};

const PROJECTS = [
  {
    kind: 'client',
    partner: true,
    media: 'shot',
    img: 'masu',
    title: 'MASU',
    year: '2024',
    url: 'https://masu.mn/',
    domain: 'masu.mn',
    mn: {
      sector: 'Жижиг бизнес',
      client: 'Кассын программ',
      desc: 'Жижиг бизнест зориулсан анхны үнэгүй кассын программ.',
      problem: 'Жижиг бизнест кассын программ үнэтэй, суулгахад хүндрэлтэй.',
      result: '6000 гаруй касс систем хэрэглэгчтэй болсон.',
      role: 'Бүтээгдэхүүн, процесс, хөгжүүлэлт',
    },
    en: {
      sector: 'Small business',
      client: 'Point-of-sale software',
      desc: 'The first free point-of-sale software for small businesses.',
      problem: 'POS software was expensive and hard to set up for small businesses.',
      result: 'More than 6,000 POS users.',
      role: 'Product, processes, development',
    },
  },
  {
    kind: 'own',
    media: 'shot',
    img: 'e-admin',
    title: 'E-ADMIN',
    year: '2026',
    url: 'https://www.e-admin.site/login',
    domain: 'e-admin.site',
    mn: {
      sector: 'Цахим худалдаа',
      client: 'Facebook пэйжийн худалдааны систем',
      desc: 'Facebook пэйжийн худалдааг бараа материалын системтэй холбож, чатботоор худалдаа хийх боломж олгоно.',
      problem: 'Пэйжээр ирсэн захиалгыг гараар бүртгэж, үлдэгдлээ тусад нь хөтөлдөг.',
      result: 'Facebook пэйжээр бараа борлуулдаг 200 орчим жижиг бизнес бараа материалын бүртгэл, автомат захиалга, борлуулалт, төлбөр төлөлттэй болсон.',
      role: 'Систем шинжилгээ, хөгжүүлэлт, чатбот',
    },
    en: {
      sector: 'E-commerce',
      client: 'Facebook page sales system',
      desc: 'Connects Facebook page sales to inventory management and lets customers buy through a chatbot.',
      problem: 'Page orders were logged by hand and stock was tracked separately.',
      result: 'Around 200 small businesses selling on Facebook now have inventory records, automated orders, sales and payments.',
      role: 'Systems analysis, development, chatbot',
    },
  },
  {
    kind: 'client',
    media: 'logo',
    img: 'bichil-globus',
    logoH: 56,
    title: { mn: 'Бичил Глобус', en: 'Bichil Globus' },
    year: '2016',
    url: 'https://www.bichilglobus.mn/',
    domain: 'bichilglobus.mn',
    mn: {
      panel: 'СТРАТЕГИ · ЗӨВЛӨХ ҮЙЛЧИЛГЭЭ',
      sector: 'Банк бус санхүү',
      client: 'Бичил Глобус ББСБ',
      desc: 'ББСБ-ийн 5 жилийн стратегийг боловсруулж хэрэгжүүлсэн.',
      problem: 'Бизнес моделоо шинэчилж, түүнийг хэрэгжүүлэх систем хөгжүүлэх шаардлага тулгарсан.',
      result: 'Сүүлийн 10 жил ТОП-10 ББСБ-д шалгарч байна.',
      role: 'Стратеги менежмент, процесс, зээлийн системийн шинжилгээ',
    },
    en: {
      panel: 'STRATEGY · ADVISORY',
      sector: 'Non-bank finance',
      client: 'Bichil Globus NBFI',
      desc: 'Developed and implemented the NBFI’s five-year strategy.',
      problem: 'The company needed to renew its business model and build the systems to deliver it.',
      result: 'Ranked among the top 10 non-bank financial institutions for the past 10 years.',
      role: 'Strategic management, processes, lending systems analysis',
    },
  },
  {
    kind: 'client',
    media: 'shot',
    img: 'ultimate',
    title: 'ULTIMATE OTC',
    year: '2022',
    url: 'https://ultimate.mn/en/',
    domain: 'ultimate.mn',
    mn: {
      sector: 'Үйлдвэрлэл, худалдаа',
      client: 'АПУ ХК, Талх Чихэр ХК',
      desc: 'Захиалгаас төлбөр хүртэлх (Order to Cash) ERP систем нэвтрүүлсэн.',
      problem: 'Санхүү, нөөц, борлуулалтын процесс тусдаа системүүдэд салангид байсан.',
      result: 'Монголд анх удаа 5 core бүхий ERP систем амжилттай нэвтрүүлсэн. Bloomberg TV Mongolia-гийн #madeinmongolia нэвтрүүлэгт онцлогдсон.',
      role: 'Процессын зураглал, тохиргоо, сургалт',
    },
    en: {
      sector: 'Manufacturing and trade',
      client: 'APU JSC, Talkh Chikher JSC',
      desc: 'Implemented an Order to Cash ERP system, from order to payment.',
      problem: 'Finance, inventory and sales processes were scattered across separate systems.',
      result: 'Mongolia’s first successful five-core ERP implementation. Featured on Bloomberg TV Mongolia’s #madeinmongolia.',
      role: 'Process mapping, configuration, training',
    },
  },
  {
    kind: 'client',
    media: 'logo',
    img: 'sono',
    logoH: 44,
    title: { mn: 'Соно Финтек ББСБ', en: 'Sono Fintech NBFI' },
    year: '2018',
    url: 'https://sono.mn/',
    domain: 'sono.mn',
    mn: {
      panel: 'ФИНТЕК · ҮҮСГЭН БАЙГУУЛАЛТ',
      sector: 'Финтек',
      client: 'Соно Финтек ББСБ',
      desc: 'Монголын анхдагч финтек системийг үүсгэн байгуулсан.',
      problem: 'Жижиг зээлийн зардлыг бууруулах шаардлага гарсан.',
      result: 'Нэг зээлд ноогдох зардал 98% буурсан.',
      role: 'Бизнес шинжээч, систем аналист, интеграци',
    },
    en: {
      panel: 'FINTECH · FOUNDING',
      sector: 'Fintech',
      client: 'Sono Fintech NBFI',
      desc: 'Founded one of Mongolia’s pioneering fintech systems.',
      problem: 'The cost of issuing small loans had to come down.',
      result: 'Cost per loan reduced by 98%.',
      role: 'Business analysis, systems analysis, integration',
    },
  },
  {
    kind: 'own',
    media: 'shot',
    img: 'vivid-mongolia',
    title: 'VIVID MONGOLIA',
    year: '2026',
    url: 'https://www.vividmongolia.com/',
    domain: 'vividmongolia.com',
    mn: {
      sector: 'Аялал жуулчлал',
      client: 'Vivid Travel Mongolia',
      desc: 'Монгол орны дотоод аяллыг хайж, захиалах аяллын вэб сайт.',
      problem: 'Жижиг аялал зохион байгуулагчид аяллаа нэг дор санал болгох төвлөрсөн сайтгүй байсан.',
      result: 'Аялал зохион байгуулагч компани, хөтөч бүр дотоодын болон гадаадын аялагчдаас шууд захиалга авах боломжтой болсон.',
      role: 'Систем хөгжүүлэлт, ажиллуулалт',
    },
    en: {
      sector: 'Travel',
      client: 'Vivid Travel Mongolia',
      desc: 'A travel website for finding and booking tours across Mongolia.',
      problem: 'Small tour operators had no central site to offer their tours in one place.',
      result: 'Every tour company and guide can now take bookings directly from domestic and international travellers.',
      role: 'System development and operations',
    },
  },
  {
    kind: 'client',
    media: 'shot',
    img: 'carely-mongolia',
    title: 'CARELY MONGOLIA',
    year: '2026',
    url: 'https://www.carelymongolia.com/login',
    domain: 'carelymongolia.com',
    mn: {
      sector: 'Эрүүл мэнд',
      client: 'Carely Mongolia',
      desc: 'Эрүүл мэндийн зөвлөх, дасгалжуулагчдад зориулсан систем.',
      problem: 'Илүүдэл жин нийгмийн асуудал болоод байна.',
      result: 'Илүүдэл жингийн суурь шалтгааныг шинжлэх ухааны үндэслэлтэйгээр тодорхойлдог болсон.',
      role: 'Систем хөгжүүлэлт, ажиллуулалт',
    },
    en: {
      sector: 'Healthcare',
      client: 'Carely Mongolia',
      desc: 'A system for health advisors and coaches.',
      problem: 'Excess weight has become a widespread social problem.',
      result: 'Root causes of excess weight are now identified on a scientific basis.',
      role: 'System development and operations',
    },
  },
  {
    kind: 'client',
    media: 'shot',
    img: 'brothers-team',
    title: 'BROTHERS TEAM',
    year: '2026',
    url: 'https://brothersteam.mn/',
    domain: 'brothersteam.mn',
    mn: {
      sector: 'Спорт',
      client: 'Sono Brothers сагсан бөмбөгийн клуб',
      desc: 'Багийн танилцуулга вэб, тасалбар борлуулах систем, даалгаврын программ, тоглолтын скаутын систем.',
      problem: 'Клубын үйл ажиллагаа системгүй, удирдлага сул байсан.',
      result: 'Стратеги, процесс, систем бүгд нэгдэж, клубын үйл ажиллагаа автоматжсан.',
      role: 'Дата шинжилгээ, систем хөгжүүлэлт',
    },
    en: {
      sector: 'Sports',
      client: 'Sono Brothers Basketball Club',
      desc: 'Team website, ticket sales system, task management app and game scouting system.',
      problem: 'The club ran without systems and its management was weak.',
      result: 'Strategy, processes and systems now work together, and club operations are automated.',
      role: 'Data analysis, system development',
    },
  },
];

const T = {
  mn: {
    eyebrow: 'Төслүүд',
    title: 'Хийж гүйцэтгэсэн ажил',
    lead: 'Өөрсдийн хөгжүүлсэн бүтээгдэхүүн болон харилцагчдад хэрэгжүүлсэн стратеги, ERP, финтек, вэб системийн төслүүд.',
    statProjects: 'Төсөл',
    statOwn: 'Өөрсдийн бүтээгдэхүүн',
    statSince: 'Туршлага',
    since: '2016 оноос',
    filter: 'Төслийн төрлөөр шүүх',
    all: 'Бүгд',
    own: 'Өөрсдийн бүтээгдэхүүн',
    client: 'Харилцагчийн төсөл',
    partner: 'Түнш төсөл',
    featured: 'Онцлох төсөл',
    problem: 'Асуудал',
    solution: 'Шийдэл',
    result: 'Үр дүн',
    role: 'Манай үүрэг',
    visit: (d) => `${d} руу орох`,
    shot: 'сайтын нүүр хуудас',
    logo: 'лого',
    newTab: '(шинэ цонхонд нээгдэнэ)',
    ctaTitle: 'Танай байгууллагад ч ийм үр дүн гаргая',
    cta: 'Уулзалт товлох',
  },
  en: {
    eyebrow: 'Projects',
    title: 'Work we have delivered',
    lead: 'Our own products and the strategy, ERP, fintech and web system projects we have delivered for clients.',
    statProjects: 'Projects',
    statOwn: 'Own products',
    statSince: 'Experience',
    since: 'Since 2016',
    filter: 'Filter by project type',
    all: 'All',
    own: 'Own products',
    client: 'Client projects',
    partner: 'Partner project',
    featured: 'Featured',
    problem: 'Challenge',
    solution: 'Solution',
    result: 'Result',
    role: 'Our role',
    visit: (d) => `Visit ${d}`,
    shot: 'website home page',
    logo: 'logo',
    newTab: '(opens in a new tab)',
    ctaTitle: 'Let’s deliver results like these for your organisation',
    cta: 'Book a meeting',
  },
};

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BrowserBar({ domain }) {
  return (
    <span className="wk-bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span className="wk-url">{domain}</span>
    </span>
  );
}

BrowserBar.propTypes = { domain: PropTypes.string };

function Card({ p, lang }) {
  const t = T[lang];
  const c = p[lang];
  const title = typeof p.title === 'string' ? p.title : p.title[lang];
  return (
    <li>
      <a className="wk-card" href={p.url} target="_blank" rel="noopener noreferrer">
        {p.media === 'shot' ? (
          <span className="wk-frame">
            <BrowserBar domain={p.domain} />
            <span className="wk-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/projects/${p.img}.jpg`} alt={`${title} — ${t.shot}`} width="800" height="500" loading="lazy" decoding="async" />
            </span>
          </span>
        ) : (
          <span className="wk-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/partners/${p.img}.png`} alt={`${title} ${t.logo}`} style={{ height: `${p.logoH}px` }} loading="lazy" decoding="async" />
            <span className="wk-panel">{c.panel}</span>
          </span>
        )}
        <span className="wk-body">
          <span className="wk-meta">
            <span className="wk-sector">
              {c.sector} · {p.year}
            </span>
            <span className={`wk-badge wk-badge-${p.kind}`}>{p.kind === 'own' ? t.own : p.partner ? t.partner : t.client}</span>
          </span>
          <span className="wk-name">{title}</span>
          <span className="wk-client">{c.client}</span>
          <span className="wk-desc">{c.desc}</span>
          <dl className="wk-facts">
            <dt>{t.problem}</dt>
            <dd>{c.problem}</dd>
            <dt>{t.result}</dt>
            <dd>{c.result}</dd>
            <dt>{t.role}</dt>
            <dd>{c.role}</dd>
          </dl>
          <span className="wk-visit">
            {t.visit(p.domain)}
            <Arrow />
            <span className="tv-sr"> {t.newTab}</span>
          </span>
        </span>
      </a>
    </li>
  );
}

Card.propTypes = { p: PropTypes.object, lang: PropTypes.oneOf(['mn', 'en']) };

export default function WorkPage({ lang = 'mn' }) {
  const t = T[lang] || T.mn;
  const f = FEATURED[lang];
  const [kind, setKind] = useState('all');

  const ownCount = PROJECTS.filter((p) => p.kind === 'own').length + 1; // + онцлох төсөл
  const clientCount = PROJECTS.filter((p) => p.kind === 'client').length;
  const total = PROJECTS.length + 1;
  const chips = [
    { id: 'all', label: t.all, n: total },
    { id: 'own', label: t.own, n: ownCount },
    { id: 'client', label: t.client, n: clientCount },
  ];
  const cases = kind === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kind === kind);

  return (
    <>
      <section className="sec wk-hero">
        <div className="wrap wk-hero-grid">
          <div>
            <p className="wk-eyebrow">{t.eyebrow}</p>
            <h1 className="h1 wk-h1">{t.title}</h1>
          </div>
          <div>
            <p className="wk-lead">{t.lead}</p>
            <dl className="wk-stats">
              <div>
                <dt>{t.statProjects}</dt>
                <dd>{total}</dd>
              </div>
              <div>
                <dt>{t.statOwn}</dt>
                <dd>{ownCount}</dd>
              </div>
              <div>
                <dt>{t.statSince}</dt>
                <dd>{t.since}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="wrap wk-chips" role="group" aria-label={t.filter}>
          {chips.map((c) => (
            <button key={c.id} type="button" aria-pressed={kind === c.id} className={kind === c.id ? 'wk-chip is-on' : 'wk-chip'} onClick={() => setKind(c.id)}>
              {c.label} <span className="wk-chip-n">{c.n}</span>
            </button>
          ))}
        </div>
      </section>

      {kind !== 'client' && (
        <section className="wk-feat-sec">
          <div className="wrap">
            <a className="wk-card wk-feat" href={FEATURED.url} target="_blank" rel="noopener noreferrer">
              <span className="wk-feat-media">
                <span className="wk-feat-frame">
                  <BrowserBar domain={FEATURED.domain} />
                  <span className="wk-shot">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/projects/${FEATURED.img}.jpg`} alt={`${FEATURED.title} — ${t.shot}`} width="800" height="500" decoding="async" />
                  </span>
                </span>
              </span>
              <span className="wk-feat-body">
                <span className="wk-tags">
                  <span className="wk-badge wk-badge-feat">{t.featured}</span>
                  <span className="wk-badge wk-badge-own">{t.own}</span>
                </span>
                <span className="wk-sector">
                  {f.sector} · {FEATURED.year}
                </span>
                <span className="wk-name wk-name-lg">{FEATURED.title}</span>
                <span className="wk-desc wk-desc-lg">{f.desc}</span>
                <dl className="wk-facts">
                  <dt>{t.problem}</dt>
                  <dd>{f.problem}</dd>
                  <dt>{t.solution}</dt>
                  <dd>{f.solution}</dd>
                  <dt>{t.result}</dt>
                  <dd>{f.result}</dd>
                  <dt>{t.role}</dt>
                  <dd>{f.role}</dd>
                </dl>
                <span className="wk-visit">
                  {t.visit(FEATURED.domain)}
                  <Arrow />
                  <span className="tv-sr"> {t.newTab}</span>
                </span>
              </span>
            </a>
          </div>
        </section>
      )}

      <section className="sec wk-list-sec">
        <ul className="wrap wk-grid">
          {cases.map((p) => (
            <Card key={p.img} p={p} lang={lang} />
          ))}
        </ul>
      </section>

      <section className="sec wk-cta">
        <div className="wrap wk-cta-inner">
          <h2>{t.ctaTitle}</h2>
          <Link href={href(lang, '/contact')} className="wk-cta-btn">
            {t.cta}
          </Link>
        </div>
      </section>
    </>
  );
}

WorkPage.propTypes = {
  lang: PropTypes.oneOf(['mn', 'en']),
};
