'use client';

import Link from 'next/link';
import Scene from './scenes';
import { href } from './nav';

// Нэгдсэн «Үйлчилгээ» хуудас: Арга зүй + Үйлчилгээ + Оношилгоо (дизайн файлын Uilchilgee2).

const T = {
  mn: {
    eyebrow: 'Үйлчилгээ',
    h1a: 'Стратегиас ',
    h1b: 'систем',
    h1c: ' хүртэл',
    lead: 'Эхлээд бизнесээ тодорхой болгоод, дараа нь түүнд тохирох системийг сонгож нэвтрүүлнэ. Бүгдийг нэг багаар.',
    cta: 'Уулзалт товлох',
    where: 'Хаанаас эхлэх вэ?',
    together: 'Танай баг + манай баг = нэг төсөл',
    stagesTitle: 'Гурван шат, нэг зорилго',
    stagesLead: 'Аль ч шатнаас эхэлж болно. Шат бүр дараагийнхаа суурь болдог.',
    stages: [
      { scene: 's1', title: 'Стратеги, бизнес модель', line: 'Чиглэл, зорилт, орлогын загвараа тодорхой болгоно.', chips: ['Стратеги', 'Бизнес модель', 'KPI'] },
      { scene: 's3', title: 'Бизнес процесс', line: 'Процессыг зурж, давхардал, гацааг арилгаж, хэн юу хийхийг тогтооно.', chips: ['Зураглал', 'RACI', 'Өөрчлөлт'] },
      { scene: 's4', title: 'Систем, цахимжуулалт', line: 'Шаардлага бичиж, тохирох системийг сонгож, нэвтрүүлж хүлээлгэн өгнө.', chips: ['Шаардлага', 'Сонголт', 'Нэвтрүүлэлт'] },
    ],
    stats: [
      ['98%', 'нэг зээлд ноогдох зардал буурсан · Соно'],
      ['6000+', 'касс систем хэрэглэгч · MASU'],
      ['5 core', 'ERP нэг дор нэвтрүүлсэн · АПУ, Талх Чихэр'],
      ['10+', 'жилийн туршлага, 6 мэргэшлийн чиглэл'],
    ],
    dxEyebrow: 'Хаанаас эхлэхээ мэдэхгүй байна уу?',
    dxTitle: 'Системийн оношилгооноос эхэл',
    dxLead: 'Одоо ашиглаж буй системүүдээ бизнестэй нийцэж байгаа эсэх, зардал, давхардлаар нь үнэлж, юуг хадгалах, сайжруулах, солихыг тайлангаар өгнө.',
    dxCta: 'Оношилгоо захиалах',
    dxScore: '/ 100 · жишээ',
    dxAria: 'Жишээ оноо 68/100',
    stepsTitle: 'Хамтран ажиллах явц',
    stepsLead: 'Танилцах уулзалтаас дүгнэлт хүртэл зургаан алхам, сар бүр ил тод тайлантай.',
    steps: [
      ['Танилцах уулзалт', '30 минут, төлбөргүй'],
      ['Нууцлалын гэрээ байгуулах', 'Танай мэдээллийг хамгаална'],
      ['Анхан шатны мэдээлэл цуглуулах', 'Гэрээний хүрээ, цагийг тооцоход'],
      ['Зөвлөх үйлчилгээний гэрээ байгуулах', 'Ажлын хүрээ, хүн цагийг тусгана'],
      ['Судалгаа хийх, мэдээлэл цуглуулах', 'Сар бүр цагийн тайлантай'],
      ['Дүгнэлт гаргах, аргазүй боловсруулах', 'Үр дүн, баримт бичгийг хүлээлгэн өгнө'],
    ],
    pricing: 'Үнийн дэлгэрэнгүй →',
  },
  en: {
    eyebrow: 'Services',
    h1a: 'From strategy to ',
    h1b: 'systems',
    h1c: '',
    lead: 'First we make the business clear, then we choose and implement the systems that fit it. One team for all of it.',
    cta: 'Book a meeting',
    where: 'Where to start?',
    together: 'Your team + our team = one project',
    stagesTitle: 'Three stages, one goal',
    stagesLead: 'You can start at any stage. Each one lays the ground for the next.',
    stages: [
      { scene: 's1', title: 'Strategy and business model', line: 'Get your direction, goals and revenue model clear.', chips: ['Strategy', 'Business model', 'KPI'] },
      { scene: 's3', title: 'Business process', line: 'Map the processes, remove duplication and bottlenecks, and agree who does what.', chips: ['Process maps', 'RACI', 'Change'] },
      { scene: 's4', title: 'Systems and digitalisation', line: 'Write the requirements, choose the right system, implement and hand it over.', chips: ['Requirements', 'Selection', 'Implementation'] },
    ],
    stats: [
      ['98%', 'lower cost per loan · Sono'],
      ['6000+', 'point-of-sale users · MASU'],
      ['5 core', 'ERP modules in one go · APU, Talkh Chikher'],
      ['10+', 'years of experience, 6 areas of expertise'],
    ],
    dxEyebrow: 'Not sure where to start?',
    dxTitle: 'Start with a system diagnostic',
    dxLead: 'We assess the systems you use today for fit with the business, cost and duplication, and tell you in a report what to keep, improve or replace.',
    dxCta: 'Order a diagnostic',
    dxScore: '/ 100 · example',
    dxAria: 'Example score 68/100',
    stepsTitle: 'How we work together',
    stepsLead: 'Six steps from the first meeting to the conclusions, with a transparent monthly report.',
    steps: [
      ['Introductory meeting', '30 minutes, free'],
      ['Non-disclosure agreement', 'Your information stays protected'],
      ['Initial information', 'To size the scope and hours'],
      ['Consulting agreement', 'Scope and person-hours in writing'],
      ['Research and data gathering', 'Monthly time report'],
      ['Conclusions and method', 'Results and documents handed over'],
    ],
    pricing: 'Pricing details →',
  },
};

export default function ServicesPage({ lang = 'mn' }) {
  const t = T[lang] || T.mn;
  const n = t.steps.length;
  return (
    <div className="tvi">
      <section className="sec sv-hero">
        <div className="wrap cols2 sv-hero-grid">
          <div className="sv-rise">
            <p className="sv-eyebrow">{t.eyebrow}</p>
            <h1 className="h1 sv-h1">
              {t.h1a}
              <span className="sv-gold">{t.h1b}</span>
              {t.h1c}
            </h1>
            <p className="sv-lead">{t.lead}</p>
            <div className="sv-btns">
              <Link className="sv-btn sv-btn-primary" href={href(lang, '/contact')}>
                {t.cta}
              </Link>
              <a className="sv-btn sv-btn-ghost" href="#diagnostic">
                {t.where}
              </a>
            </div>
          </div>
          <div className="sv-hero-art sv-rise" style={{ '--d': '.15s' }}>
            <Scene name="s2" lang={lang} />
            <p className="sv-hero-cap">{t.together}</p>
          </div>
        </div>
      </section>

      <section className="sec sv-stages">
        <div className="wrap">
          <div className="sv-head">
            <h2 className="sv-h2">{t.stagesTitle}</h2>
            <p className="sv-muted">{t.stagesLead}</p>
          </div>
          <div className="cols3 sv-cards">
            {t.stages.map((s, i) => (
              <article key={s.title} className={`sv-card sv-rise sv-stair-${i}`} style={{ '--d': `${0.1 + i * 0.15}s` }}>
                <div className={`sv-card-art sv-art-${i}`}>
                  <Scene name={s.scene} lang={lang} />
                </div>
                <div className={`sv-card-body sv-top-${i}`}>
                  <span className="sv-num">0{i + 1}</span>
                  <h3 className="sv-h3">{s.title}</h3>
                  <p className="sv-line">{s.line}</p>
                  <div className="sv-chips">
                    {s.chips.map((c) => (
                      <span key={c} className="sv-chip">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sv-stats">
        <div className="wrap cols4 sv-stats-grid">
          {t.stats.map(([v, l]) => (
            <div key={v} className="sv-stat">
              <span className="sv-stat-v">{v}</span>
              <span className="sv-stat-l">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="diagnostic" className="sec sv-dx">
        <div className="wrap cols2 sv-dx-grid">
          <div>
            <p className="sv-dx-eyebrow">{t.dxEyebrow}</p>
            <h2 className="sv-h2 sv-white">{t.dxTitle}</h2>
            <p className="sv-dx-lead">{t.dxLead}</p>
            <div className="sv-btns">
              <Link className="sv-btn sv-btn-gold" href={href(lang, '/contact')}>
                {t.dxCta}
              </Link>
            </div>
          </div>
          <div className="sv-ring-wrap">
            <svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label={t.dxAria}>
              <circle cx="110" cy="110" r="96" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="14" />
              <circle className="sv-ring" cx="110" cy="110" r="96" fill="none" stroke="#d2ad6a" strokeWidth="14" strokeLinecap="round" strokeDasharray="603" strokeDashoffset="193" transform="rotate(-90 110 110)" />
              <text x="110" y="112" textAnchor="middle" fontFamily="'Source Serif 4', Georgia, serif" fontWeight="600" fontSize="58" fill="#ffffff">
                68
              </text>
              <text x="110" y="142" textAnchor="middle" fontSize="14" fill="rgba(233,237,243,.7)">
                {t.dxScore}
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="sec sv-steps-sec">
        <div className="wrap">
          <h2 className="sv-h2">{t.stepsTitle}</h2>
          <p className="sv-muted sv-steps-lead">{t.stepsLead}</p>
          <div className="sv-steps-wrap">
            <svg className="sv-road" viewBox="0 0 1104 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M22,22 C110,22 120,40 210,40 C300,40 310,58 398,58 C488,58 498,76 586,76 C676,76 686,94 774,94 C864,94 874,112 962,112 L1104,112" />
            </svg>
            <ol className="sv-steps">
              {t.steps.map(([title, desc], i) => (
                <li key={title} style={{ '--mt': `${i * 18}px` }}>
                  <span className={`sv-step-n${i === n - 1 ? ' last' : ''}`}>{i + 1}</span>
                  <strong>{title}</strong>
                  <span className="sv-step-d">{desc}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="sv-pricing">
            <Link href={href(lang, '/pricing')}>{t.pricing}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
