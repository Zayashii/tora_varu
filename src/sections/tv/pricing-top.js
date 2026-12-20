'use client';

import PropTypes from 'prop-types';

// Үнийн хуудасны дээд хэсэг (эхний дэлгэцэд багтана) ба жишээ багцууд — дизайн файлын Pricing artboard.

const fmt = (n) => `${n.toLocaleString('en-US')}₮`;
const RATE_R = 80000;
const RATE_D = 155000;

const T = {
  mn: {
    eyebrow: 'Үнэ',
    h1a: 'Хүн цагаар. ',
    h1b: 'Ил тод.',
    lead: 'Та зөвхөн зарцуулсан цагийнхаа төлбөрийг төлнө. Ажлын төрлөөс хамаарч хоёр түвшний үнэ хэрэглэнэ.',
    checks: ['Танилцах уулзалт төлбөргүй', 'Сар бүр зөвлөх, ажлаар задалсан цагийн тайлан', 'Бодит цагаар нэхэмжилнэ'],
    calc: 'Төсвөө тооцоолох ↓',
    per: ' / хүн цаг',
    rateR: 'Судалгаа, гүйцэтгэл',
    rateD: 'Дүгнэлт, шийдвэр',
    chipsR: ['Ярилцлага, ажиглалт', 'Процессын зураглал', 'Өгөгдлийн шинжилгээ', 'Тохиргоо, сургалт'],
    chipsD: ['Стратеги, архитектур', 'Үнэлгээний дүгнэлт', 'Удирдлагын танилцуулга', 'Ахлах зөвлөхийн хяналт'],
    packsTitle: 'Жишээ багц',
    packsLead: 'Түгээмэл ажлуудад ойролцоогоор хэдэн цаг ордог вэ. Багц дээр дарахад доорх тооцоолуурт цаг нь орно.',
    research: 'Судалгаа',
    decision: 'Дүгнэлт',
    h: 'ц',
    note: 'Цагийн тоо нь жишээ. Эцсийн хүрээг танилцах уулзалтаар тохирно.',
    packs: [
      ['Хамгийн түгээмэл', 'Системийн оношилгоо', 'Одоогийн системүүдийн нийцэл, ашиглалт, зардал, эрсдэлийн үнэлгээ, зөвлөмж.', 24, 8, '2–3 долоо хоног'],
      ['Нэг хэлтэс', 'Бизнес процессын зураглал', 'Нэг чиглэлийн процессыг зурж, гацаа, давхардлыг олж, шинэ процесс санал болгох.', 40, 10, '3–4 долоо хоног'],
      ['Программ сонгохын өмнө', 'Системийн шаардлага, сонголт', 'Шаардлага бичих, нийлүүлэгчдийн саналыг харьцуулах, гэрээний эрсдэл шалгах.', 60, 16, '5–6 долоо хоног'],
    ],
  },
  en: {
    eyebrow: 'Pricing',
    h1a: 'By the hour. ',
    h1b: 'Transparent.',
    lead: 'You pay only for the hours we spend. Two rate levels apply, depending on the type of work.',
    checks: ['The introductory meeting is free', 'A monthly time report by consultant and task', 'Invoiced on actual hours'],
    calc: 'Estimate your budget ↓',
    per: ' / person-hour',
    rateR: 'Research and delivery',
    rateD: 'Conclusions and decisions',
    chipsR: ['Interviews, observation', 'Process mapping', 'Data analysis', 'Configuration, training'],
    chipsD: ['Strategy, architecture', 'Assessment conclusions', 'Management briefings', 'Senior consultant review'],
    packsTitle: 'Example packages',
    packsLead: 'Roughly how many hours common engagements take. Click a package to load its hours into the calculator below.',
    research: 'Research',
    decision: 'Decisions',
    h: 'h',
    note: 'Hours are examples. The final scope is agreed at the introductory meeting.',
    packs: [
      ['Most common', 'System diagnostic', 'Assess current systems for fit, use, cost and risk, with recommendations.', 24, 8, '2–3 weeks'],
      ['One department', 'Business process mapping', 'Map one area’s processes, find bottlenecks and duplication, propose the new process.', 40, 10, '3–4 weeks'],
      ['Before choosing software', 'System requirements and selection', 'Write requirements, compare vendor offers, check contract risks.', 60, 16, '5–6 weeks'],
    ],
  },
};

export default function PricingTop({ lang = 'mn', hR, hD, onPick }) {
  const t = T[lang] || T.mn;
  return (
    <>
      <section className="sec pr-hero">
        <div className="wrap cols2 pr-hero-grid">
          <div>
            <p className="sv-eyebrow">{t.eyebrow}</p>
            <h1 className="h1 pr-h1">
              {t.h1a}
              <span className="sv-gold">{t.h1b}</span>
            </h1>
            <p className="pr-lead">{t.lead}</p>
            <ul className="pr-checks">
              {t.checks.map((c) => (
                <li key={c}>
                  <span aria-hidden="true">✓</span>
                  {c}
                </li>
              ))}
            </ul>
            <a className="sv-btn sv-btn-primary" href="#calc">
              {t.calc}
            </a>
          </div>
          <div className="pr-rates">
            <article className="pr-rate pr-rate-r">
              <div className="pr-rate-top">
                <p className="pr-rate-name">{t.rateR}</p>
                <p className="pr-rate-price">
                  <span>{fmt(RATE_R)}</span>
                  <small>{t.per}</small>
                </p>
              </div>
              <div className="sv-chips">
                {t.chipsR.map((c) => (
                  <span key={c} className="sv-chip">
                    {c}
                  </span>
                ))}
              </div>
            </article>
            <article className="pr-rate pr-rate-d">
              <div className="pr-rate-top">
                <p className="pr-rate-name">{t.rateD}</p>
                <p className="pr-rate-price">
                  <span>{fmt(RATE_D)}</span>
                  <small>{t.per}</small>
                </p>
              </div>
              <div className="sv-chips">
                {t.chipsD.map((c) => (
                  <span key={c} className="sv-chip pr-chip-dk">
                    {c}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec pr-packs-sec">
        <div className="wrap">
          <h2 className="sv-h2">{t.packsTitle}</h2>
          <p className="sv-muted pr-packs-lead">{t.packsLead}</p>
          <div className="cols3 pr-packs">
            {t.packs.map(([tag, name, desc, r, d, weeks]) => {
              const on = hR === r && hD === d;
              return (
                <button key={name} type="button" className={`pr-pack${on ? ' on' : ''}`} onClick={() => onPick(r, d)} aria-pressed={on}>
                  <span className="pr-pack-tag">{tag}</span>
                  <span className="pr-pack-name">{name}</span>
                  <span className="pr-pack-desc">{desc}</span>
                  <span className="pr-pack-meta">
                    <span>
                      {t.research} {r} {t.h}
                    </span>
                    <span>
                      {t.decision} {d} {t.h}
                    </span>
                    <span>{weeks}</span>
                  </span>
                  <span className="pr-pack-sum">≈ {fmt(r * RATE_R + d * RATE_D)}</span>
                </button>
              );
            })}
          </div>
          <p className="pr-note">{t.note}</p>
        </div>
      </section>
    </>
  );
}

PricingTop.propTypes = {
  lang: PropTypes.oneOf(['mn', 'en']),
  hR: PropTypes.number,
  hD: PropTypes.number,
  onPick: PropTypes.func,
};
