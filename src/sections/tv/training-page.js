'use client';

import { useState } from 'react';
import Scene from './scenes';

// "Сургалт" хуудас (/training, /en/training): «Программаас өмнө бизнес процесс» үнэгүй
// сургалтын танилцуулга ба бүртгэл. Сургалтыг байгууллага дээр очиж явуулна (2026-12-20):
// хүсэлт ирэхэд өдрөө тохирно, бүртгэлүүд админы «Сургалт» табд орно.

const T = {
  mn: {
    eyebrow: 'ШИНЭ ХАРИЛЦАГЧ СУРГАЛТ 80% хямдралтай',
    title: 'Программаас өмнө бизнес процесс',
    titleA: 'Программаас өмнө ',
    titleB: 'бизнес процесс',
    audience: 'Удирдлага, IT багт',
    lead: 'Эхлээд бизнес процессоо тодорхой болгоод, дараа нь программ сонгоно. Дасгал бүрийг өөрийн компани дээрээ хийж, системийн оноо, гол 3 асуудал, төлөвлөгөөтэй гарна.',
    cta: 'Бүртгүүлэх',
    program: 'Хөтөлбөр харах',
    facts: [['Хугацаа', '4 эсвэл 8 цаг'], ['Хэдэн хүн', '8–24 хүн'], ['Хаана', 'Танай байгууллага дээр']],
    onsite: 'Бид очиж явуулна',
    onsiteNote: 'Танай байгууллага дээр · өдрөө тохирно',
    onsiteTag: '4 эсвэл 8 цаг',
    prepTitle: 'Ирэхдээ бэлдэх зүйл',
    prep: ['Ашигладаг системүүдийн жагсаалт', 'Сарын IT, лицензийн зардал (ойролцоогоор)', 'Хамгийн их цаг авдаг 1–2 тайлан'],
    prepNote: 'Дасгалыг эдгээр дээр хийнэ. Мэдээлэл танайх хэвээр үлдэнэ.',
    choose: 'Сургалтын хувилбар',
    undecided: 'Аль нь тохирохыг хамтдаа шийдье',
    undecidedNote: 'Богино ярилцлагаар оролцогчид, өдрөө тохирно',
    onsiteShort: 'Танай байгууллага дээр',
    formatsTitle: 'Хоёр хувилбар',
    perHour: '1 цаг:',
    hourWas: '250,000₮',
    hourNow: '50,000₮',
    formats: [
      {
        id: '4h', name: '4 цаг', tag: 'Удирдлагын баг', dark: false,
        price: { was: '1,000,000₮', now: '200,000₮', save: '800,000₮ хэмнэнэ' },
        rows: [
          ['Хэнд', 'Гүйцэтгэх захирал, санхүү, үйл ажиллагаа, хүний нөөцийн захирал'],
          ['Зорилго', 'Шийдвэр гаргахад хэрэгтэй ойлголт, өөрийн компанийн байдлыг таних'],
          ['Агуулга', 'М0, М1, М2, М4, М5 · 2 дасгал'],
          ['Нэг удаад', '8–20 хүн, 1–3 байгууллага'],
          ['Дараа нь', 'Үнэгүй системийн үнэлгээ (30 минут)'],
        ],
      },
      {
        id: '8h', name: '8 цаг', tag: 'Удирдлага ба IT баг хамтдаа', dark: true,
        price: { was: '2,000,000₮', now: '400,000₮', save: '1,600,000₮ хэмнэнэ' },
        rows: [
          ['Хэнд', 'Удирдлага болон IT, дижитал шилжилтийн төслийн баг'],
          ['Зорилго', 'Ойлголтоос гадна өөрийн компанийн төлөвлөгөө, хэрэгслийг гаргаж авах'],
          ['Агуулга', 'М0–М6 · 6 дасгал · 90 хоногийн төлөвлөгөө'],
          ['Нэг удаад', '10–24 хүн, 1–4 байгууллага (байгууллага бүрээс 3–6 хүн)'],
          ['Дараа нь', 'Үнэгүй системийн үнэлгээ + 30 хоногийн дараа төлөвлөгөөг хянах уулзалт'],
        ],
      },
    ],
    modulesTitle: 'Модулиуд',
    modulesLead: 'Бүх дасгалыг зохиомол кейс биш, оролцогчдын өөрийн компани дээр хийнэ.',
    modules: [
      ['М0', 'Ирээдүй 2027–2030: шуугиан ба бодит байдал', 'AI агент, нэг удаагийн программ, өгөгдөл — аль нь танай бизнест хэзээ хүрэх, юуг одооноос бэлдэх', true],
      ['М1', 'AI ба IT зардлын шинэ бодит байдал', 'AI IT ажлыг хэр хурдасгасан, хэмнэлт хэнд очиж байгаа; нийлүүлэгчээс асуух 3 асуулт', true],
      ['М2', 'Моделоос эхэл', 'Систем сонгохоос өмнө бизнес модель, процесс, хэмжүүрээ тодорхойлох; процессын зураг', true],
      ['М3', 'Хэмжилт ба KPI', 'Хэмжүүрийн мод: юуг, хэр давтамжтай хэмжих, хэн юу хийх', false],
      ['М4', 'Одоогийн системээ үнэлэх', '5 үзүүлэлт, 10 асуулттай тест — сайжруулах, хямдруулах, эсвэл солих', true],
      ['М5', 'IT төсөл, гэрээ, нийлүүлэгч', 'Гэрээний 7 шалгалт, царцсан төслийн 5 шинж ба түүнийг хөдөлгөх алхам', true],
      ['М6', 'Хүмүүс ба өөрчлөлт', 'Шинэ системийг хэн эзэмших, сургалтын төлөвлөгөө, хуучин аргадаа буцахаас сэргийлэх', false],
    ],
    both: '4ц · 8ц',
    only8: 'Зөвхөн 8ц',
    outTitle: 'Та юутай гарах вэ',
    outs: [
      ['Системийн оноо', 'Танай компанийн системийн эрүүл мэндийн оноо 100-аас, 5 үзүүлэлтээр.'],
      ['Гол 3 асуудал', 'Багаараа тодорхойлсон 3 асуудал, тус бүрийн хариуцагч.'],
      ['90 хоногийн төлөвлөгөө', '8 цагийн хувилбарт: 30 хоногт юуг зогсоох, 60 хоногт юуг засах, 90 хоногт юуг хэмжих.'],
    ],
    regTitle: 'Бүртгүүлэх',
    regLead: 'Хувилбараа сонгоод хүсэлт илгээнэ үү. Бид ажлын нэг өдөрт багтаан холбогдож, танай байгууллага дээр очих өдрөө тохирно.',
    sessions: 'Удахгүй болох сургалтууд',
    noSessions: 'Одоогоор нээлттэй сургалт алга. Доорх маягтаар хүсэлт илгээвэл танай байгууллагад тохирох өдрийг хамтдаа сонгоно.',
    custom: 'Манай байгууллагад тусад нь / өөр өдөр',
    customNote: 'Танай байранд эсвэл манай оффист, тохирох өдрийг хамтдаа сонгоно',
    seatsLeft: (n) => `${n} суудал үлдсэн`,
    full: 'Дүүрсэн',
    dow: ['', 'Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба', 'Ням'],
    month: (m) => `${m}-р сар`,
    f: {
      org: 'Байгууллагын нэр', contact: 'Холбогдох хүний нэр', position: 'Албан тушаал', phone: 'Утас', email: 'Имэйл',
      participants: 'Оролцох хүний тоо', format: 'Хувилбар', formatAny: 'Шийдээгүй байна', preferred: 'Тохиромжтой өдөр, цаг (заавал биш)',
      preferredPh: 'Жишээ нь: 1-р сарын сүүлээр, Мягмар эсвэл Пүрэв', message: 'Сургалтаас хүлээж буй зүйл (заавал биш)',
      privacy: 'Таны мэдээллийг зөвхөн сургалт зохион байгуулахад ашиглана.', send: 'Бүртгүүлэх', sending: 'Илгээж байна…',
      ok: 'Баярлалаа! Бүртгэлийг хүлээн авлаа. Ажлын нэг өдөрт багтаан холбогдож баталгаажуулна.',
      okSession: (s) => ` Сонгосон сургалт: ${s.date}, ${s.time}.`,
      err: 'Илгээж чадсангүй. Шаардлагатай талбаруудыг шалгаад дахин оролдоно уу, эсвэл бидэн рүү залгаарай.',
      seats: (n) => `Энэ сургалтад ${n} суудал л үлдсэн байна. Оролцох хүний тоогоо багасгах эсвэл өөр өдөр сонгоно уу.`,
      closed: 'Энэ сургалтын бүртгэл хаагдсан байна. Өөр өдөр сонгоно уу.',
    },
    faqTitle: 'Түгээмэл асуулт',
    faq: [
      ['Үнэ хэд вэ?', 'Шинэ харилцагчид 80% хямдралтай: 1 цаг 250,000₮-ийн оронд 50,000₮. 4 цагийн сургалт 200,000₮, 8 цагийнх 400,000₮. Ажлын хуудасны хавтас болон сургалтын дараах 30 минутын системийн үнэлгээ үнэд багтсан.'],
      ['Хаана болох вэ?', 'Бид танай байгууллага дээр очиж явуулна. Проектор, самбар, багийн ширээ бэлдэхэд хангалттай.'],
      ['Хэн оролцох нь зөв бэ?', '4 цагийн хувилбарт удирдлагын баг, 8 цагийн хувилбарт удирдлага болон IT, дижитал шилжилтийн баг хамтдаа. Хүний нөөцийн захирлаар дамжуулан бүртгүүлэх нь түгээмэл.'],
      ['Сургалтын дараа юу болох вэ?', 'Дараагийн өдөр слайдын PDF илгээнэ. 1–2 долоо хоногт үнэгүй системийн үнэлгээ хийж, 1–2 нүүртэй дүгнэлт өгнө.'],
    ],
  },
  en: {
    eyebrow: 'NEW CLIENTS: TRAINING 80% OFF',
    title: 'Business process before software',
    titleA: 'Business process ',
    titleB: 'before software',
    audience: 'For leadership and IT teams',
    lead: 'Get your business processes clear first, then choose the software. Every exercise is done on your own company, and you leave with a system score, your top 3 problems and a plan.',
    cta: 'Register',
    program: 'See the programme',
    facts: [['Length', '4 or 8 hours'], ['Group', '8–24 people'], ['Where', 'At your organisation']],
    onsite: 'We come to you',
    onsiteNote: 'At your organisation · date agreed together',
    onsiteTag: '4 or 8 hours',
    perHour: '1 hour:',
    hourWas: 'MNT 250,000',
    hourNow: 'MNT 50,000',
    prepTitle: 'What to prepare',
    prep: ['A list of the systems you use', 'Monthly IT and licence costs (roughly)', 'The 1–2 reports that take the most time'],
    prepNote: 'The exercises use these. Your information stays with you.',
    choose: 'Training format',
    undecided: 'Let’s decide together',
    undecidedNote: 'A short call to agree participants and date',
    onsiteShort: 'At your organisation',
    formatsTitle: 'Two formats',
    formats: [
      {
        id: '4h', name: '4 hours', tag: 'Leadership team', dark: false,
        price: { was: 'MNT 1,000,000', now: 'MNT 200,000', save: 'You save MNT 800,000' },
        rows: [
          ['For', 'CEO, finance, operations and HR directors'],
          ['Goal', 'The understanding needed to decide, and a clear view of where your company stands'],
          ['Content', 'M0, M1, M2, M4, M5 · 2 exercises'],
          ['Group', '8–20 people, 1–3 organisations'],
          ['After', 'Free system assessment (30 minutes)'],
        ],
      },
      {
        id: '8h', name: '8 hours', tag: 'Leadership and IT together', dark: true,
        price: { was: 'MNT 2,000,000', now: 'MNT 400,000', save: 'You save MNT 1,600,000' },
        rows: [
          ['For', 'Leadership together with the IT and digital transformation team'],
          ['Goal', 'Beyond understanding: your own company plan and tools'],
          ['Content', 'M0–M6 · 6 exercises · 90-day plan'],
          ['Group', '10–24 people, 1–4 organisations (3–6 people each)'],
          ['After', 'Free system assessment + a plan review meeting after 30 days'],
        ],
      },
    ],
    modulesTitle: 'Modules',
    modulesLead: 'Every exercise is done on the participants’ own company, not a made-up case.',
    modules: [
      ['M0', 'The future 2027–2030: hype and reality', 'AI agents, disposable software, data — which will reach your business and when, and what to prepare now', true],
      ['M1', 'The new reality of AI and IT costs', 'How much AI has sped up IT work and who keeps the savings; 3 questions to ask your vendor', true],
      ['M2', 'Start with the model', 'Define your business model, processes and measures before choosing a system; process map', true],
      ['M3', 'Measurement and KPIs', 'A measurement tree: what to measure, how often, and who acts on it', false],
      ['M4', 'Assess your current systems', '5 indicators and a 10-question test — improve, make cheaper, or replace', true],
      ['M5', 'IT projects, contracts and vendors', '7 contract checks, 5 signs of a stalled project and how to unblock it', true],
      ['M6', 'People and change', 'Who owns the new system, a training plan, and preventing the slide back to old ways', false],
    ],
    both: '4h · 8h',
    only8: '8h only',
    outTitle: 'What you leave with',
    outs: [
      ['System score', 'Your company’s system health score out of 100, across 5 indicators.'],
      ['Top 3 problems', 'Three problems your team identified, each with an owner.'],
      ['90-day plan', 'In the 8-hour format: what to stop in 30 days, fix in 60 and measure in 90.'],
    ],
    regTitle: 'Register',
    regLead: 'Choose a format and send a request. We will contact you within one business day to agree a date to come to your organisation.',
    sessions: 'Upcoming sessions',
    noSessions: 'There are no open sessions right now. Send a request below and we will pick a date that suits your organisation.',
    custom: 'Just for our organisation / another date',
    customNote: 'At your office or ours, on a date we agree together',
    seatsLeft: (n) => `${n} seats left`,
    full: 'Full',
    dow: ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    month: (m) => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1],
    f: {
      org: 'Organisation', contact: 'Contact person', position: 'Position', phone: 'Phone', email: 'Email',
      participants: 'Number of participants', format: 'Format', formatAny: 'Not decided yet', preferred: 'Preferred dates (optional)',
      preferredPh: 'E.g. late January, Tuesday or Thursday', message: 'What you hope to get from the training (optional)',
      privacy: 'We use your details only to organise the training.', send: 'Register', sending: 'Sending…',
      ok: 'Thank you! We have received your registration and will contact you within one business day to confirm.',
      okSession: (s) => ` Your session: ${s.date} at ${s.time}.`,
      err: 'We could not send this. Please check the required fields and try again, or give us a call.',
      seats: (n) => `Only ${n} seats are left in this session. Reduce the number of participants or choose another date.`,
      closed: 'Registration for this session has closed. Please choose another date.',
    },
    faqTitle: 'Common questions',
    faq: [
      ['How much does it cost?', 'New clients get 80% off: MNT 50,000 per hour instead of MNT 250,000. The 4-hour training is MNT 200,000 and the 8-hour one MNT 400,000. The workbook and the 30-minute system assessment afterwards are included.'],
      ['Where does it take place?', 'We come to your organisation. A projector, a whiteboard and team tables are all we need.'],
      ['Who should attend?', 'The leadership team for the 4-hour format; leadership with the IT and digital transformation team for the 8-hour format. Registration usually goes through the HR director.'],
      ['What happens afterwards?', 'The next day we send the slides as a PDF. Within 1–2 weeks we run a free system assessment and give you a 1–2 page summary.'],
    ],
  },
};

const serif = "'Source Serif 4', Georgia, serif";
const labelStyle = { display: 'grid', gap: '6px', fontSize: '14px', fontWeight: '600' };
const inputStyle = { minHeight: '46px', padding: '0 12px', border: '1px solid #d6dce6', borderRadius: '6px', font: 'inherit', fontWeight: '400', background: '#ffffff' };
const note = (bg, color) => ({ margin: '0', padding: '12px 16px', borderRadius: '6px', background: bg, color, fontSize: '15px' });

export default function TrainingPage({ lang = 'mn' }) {
  const t = T[lang] || T.mn;
  const [fmt, setFmt] = useState(''); // '4h' | '8h' | '' (хамтдаа шийдье)
  const [status, setStatus] = useState({ type: 'idle' });

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus({ type: 'sending' });
    try {
      const res = await fetch('/api/training-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          org: fd.get('org'),
          contact: fd.get('contact'),
          position: fd.get('position'),
          phone: fd.get('phone'),
          email: fd.get('email'),
          participants: fd.get('participants'),
          format: fmt,
          preferred: fd.get('preferred') || '',
          message: fd.get('message'),
          website: fd.get('website'),
          trainingId: null,
          lang,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(String(res.status));
      form.reset();
      setFmt('');
      setStatus({ type: 'ok', text: t.f.ok });
    } catch {
      setStatus({ type: 'err', text: t.f.err });
    }
  };

  const optStyle = (on) => ({
    display: 'grid',
    gap: '4px',
    textAlign: 'left',
    padding: '16px 18px',
    borderRadius: '6px',
    border: on ? '2px solid #173b6c' : '1px solid #d6dce6',
    background: on ? '#f3f7fc' : '#ffffff',
    font: 'inherit',
    color: '#0d1b2a',
    cursor: 'pointer',
  });

  const choices = [
    ...t.formats.map((f) => ({ id: f.id, title: `${f.name} · ${f.tag}`, note: `${t.onsiteShort} · ${f.rows[2][1]}` })),
    { id: '', title: t.undecided, note: t.undecidedNote },
  ];

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="sec tr-hero">
        <div className="wrap cols2 tr-hero-grid">
          <div>
            <p className="tr-eyebrow">
              <span>{t.eyebrow}</span>
              {t.audience}
            </p>
            <h1 className="h1 tr-h1">
              {t.titleA}
              <span className="sv-gold">{t.titleB}</span>
            </h1>
            <p className="tr-lead">{t.lead}</p>
            <dl className="tr-facts">
              {t.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="sv-btns">
              <a className="sv-btn sv-btn-primary" href="#register">
                {t.cta}
              </a>
              <a className="sv-btn sv-btn-ghost" href="#modules">
                {t.program}
              </a>
            </div>
          </div>
          <div className="tr-hero-side">
            <div className="tr-hero-art">
              <Scene name="s4" lang={lang} />
            </div>
            <a className="tr-onsite" href="#register">
              <span>
                <span className="tr-onsite-k">{t.onsite}</span>
                <span className="tr-onsite-v">{t.onsiteNote}</span>
              </span>
              <span className="tr-onsite-tag">{t.onsiteTag}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---- Хоёр хувилбар ---- */}
      <section className="sec" style={{ padding: '0 0 96px' }}>
        <div className="wrap">
          <h2 className="tr-sr" style={{ position: 'absolute', left: '-9999px' }}>{t.formatsTitle}</h2>
          <div className="cols2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '24px' }}>
            {t.formats.map((f) => (
              <article key={f.id} className="tr-fmt" style={{ background: f.dark ? '#0d1b2a' : '#ffffff', color: f.dark ? '#e9edf3' : '#0d1b2a', border: f.dark ? '0' : '1px solid #d6dce6', borderRadius: '6px', padding: '40px' }}>
                <p style={{ margin: '0 0 6px', fontSize: '15px', fontWeight: '600', color: f.dark ? '#d2ad6a' : '#173b6c' }}>{f.tag}</p>
                <div className="tr-price-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px 20px', margin: '0 0 24px' }}>
                  <div>
                    <p style={{ margin: '0', fontFamily: serif, fontWeight: '600', fontSize: '48px', lineHeight: '1.1', letterSpacing: '-0.02em', color: f.dark ? '#ffffff' : '#0d1b2a' }}>{f.name}</p>
                    <p style={{ margin: '6px 0 0', fontSize: '14px', color: f.dark ? 'rgba(233,237,243,0.7)' : '#586477' }}>
                      {t.perHour} <s>{t.hourWas}</s> → <strong style={{ color: f.dark ? '#f0a39b' : '#c62828' }}>{t.hourNow}</strong>
                    </p>
                  </div>
                  <div className="tr-price" style={{ textAlign: 'right' }}>
                    <p style={{ margin: '0', fontSize: '20px', fontWeight: '600', color: f.dark ? 'rgba(233,237,243,0.7)' : '#586477' }}>
                      <s>{f.price.was}</s>
                      <span style={{ display: 'inline-block', marginLeft: '8px', padding: '2px 8px', borderRadius: '999px', background: '#c62828', color: '#ffffff', fontSize: '11.5px', fontWeight: '700', verticalAlign: '1px' }}>−80%</span>
                    </p>
                    <p style={{ margin: '2px 0 0', fontFamily: serif, fontSize: '34px', fontWeight: '600', lineHeight: '1.1', color: f.dark ? '#d2ad6a' : '#173b6c' }}>{f.price.now}</p>
                    <p style={{ margin: '2px 0 0', fontSize: '13px', fontWeight: '700', color: f.dark ? '#f0a39b' : '#c62828' }}>{f.price.save}</p>
                  </div>
                </div>
                <dl style={{ margin: '0', display: 'grid', gap: '14px' }}>
                  {f.rows.map(([k, v]) => (
                    <div key={k} style={{ display: 'grid', gridTemplateColumns: '110px minmax(0, 1fr)', gap: '12px', paddingTop: '14px', borderTop: `1px solid ${f.dark ? 'rgba(233,237,243,0.16)' : '#e4e8ee'}` }}>
                      <dt style={{ fontSize: '14px', color: f.dark ? 'rgba(233,237,243,0.6)' : '#586477' }}>{k}</dt>
                      <dd style={{ margin: '0', color: f.dark ? 'rgba(233,237,243,0.9)' : '#2b3442' }}>{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Модулиуд ---- */}
      <section id="modules" className="sec" style={{ padding: '0 0 96px', scrollMarginTop: '80px' }}>
        <div className="wrap cols2" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 2fr)', gap: '48px' }}>
          <div>
            <h2 style={{ margin: '0 0 12px', fontFamily: serif, fontWeight: '600', fontSize: '34px' }}>{t.modulesTitle}</h2>
            <p style={{ margin: '0', color: '#586477' }}>{t.modulesLead}</p>
          </div>
          <ol style={{ margin: '0', padding: '0', listStyle: 'none', borderTop: '1px solid #0d1b2a' }}>
            {t.modules.map(([code, name, desc, both]) => (
              <li key={code} className="tr-mod" style={{ display: 'grid', gridTemplateColumns: '56px minmax(0, 1fr) auto', gap: '16px', alignItems: 'center', padding: '18px 0', borderBottom: '1px solid #d6dce6' }}>
                <span className="tr-mnum">{code}</span>
                <span>
                  <strong style={{ display: 'block', fontSize: '17px', marginBottom: '4px' }}>{name}</strong>
                  <span style={{ color: '#586477' }}>{desc}</span>
                </span>
                <span className={both ? 'tr-pill' : 'tr-pill p8'}>{both ? t.both : t.only8}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Та юутай гарах вэ ---- */}
      <section className="sec" style={{ padding: '96px 0', background: '#0d1b2a', color: '#e9edf3' }}>
        <div className="wrap">
          <h2 style={{ margin: '0 0 40px', fontFamily: serif, fontWeight: '600', fontSize: '34px', color: '#ffffff' }}>{t.outTitle}</h2>
          <div className="cols3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '32px' }}>
            {t.outs.map(([k, v], i) => (
              <div key={k} style={{ borderTop: '2px solid #d2ad6a', paddingTop: '20px' }}>
                <p style={{ margin: '0 0 8px', fontSize: '14px', fontWeight: '700', color: '#d2ad6a' }}>0{i + 1}</p>
                <p style={{ margin: '0 0 8px', fontFamily: serif, fontWeight: '600', fontSize: '24px', color: '#ffffff' }}>{k}</p>
                <p style={{ margin: '0', color: 'rgba(233,237,243,0.78)' }}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Бүртгэл ---- */}
      <section id="register" className="sec" style={{ padding: '96px 0', background: '#eceff4', scrollMarginTop: '80px' }}>
        <div className="wrap cols2" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.3fr)', gap: '56px', alignItems: 'start' }}>
          <div>
            <h2 style={{ margin: '0 0 12px', fontFamily: serif, fontWeight: '600', fontSize: '38px' }}>{t.regTitle}</h2>
            <p style={{ margin: '0', color: '#586477' }}>{t.regLead}</p>
            <div className="tr-prep">
              <p className="tr-prep-t">{t.prepTitle}</p>
              <ol>
                {t.prep.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <p className="tr-prep-n">{t.prepNote}</p>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate style={{ background: '#ffffff', border: '1px solid #d6dce6', borderRadius: '6px', padding: '40px', display: 'grid', gap: '20px' }}>
            <fieldset style={{ margin: '0', padding: '0', border: '0', display: 'grid', gap: '10px' }}>
              <legend style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px' }}>{t.choose}</legend>
              {choices.map((c) => {
                const on = fmt === c.id;
                return (
                  <button key={c.id || 'any'} type="button" aria-pressed={on} onClick={() => setFmt(c.id)} style={optStyle(on)}>
                    <strong>{c.title}</strong>
                    <span style={{ fontSize: '14px', color: '#586477' }}>{c.note}</span>
                  </button>
                );
              })}
            </fieldset>

            <div className="cols2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '16px' }}>
              <label style={labelStyle}>{t.f.org}<input name="org" type="text" required autoComplete="organization" style={inputStyle} /></label>
              <label style={labelStyle}>{t.f.participants}<input name="participants" type="number" min="1" max="60" defaultValue="3" required style={inputStyle} /></label>
              <label style={labelStyle}>{t.f.contact}<input name="contact" type="text" required autoComplete="name" style={inputStyle} /></label>
              <label style={labelStyle}>{t.f.position}<input name="position" type="text" autoComplete="organization-title" style={inputStyle} /></label>
              <label style={labelStyle}>{t.f.phone}<input name="phone" type="tel" required autoComplete="tel" style={inputStyle} /></label>
              <label style={labelStyle}>{t.f.email}<input name="email" type="email" required autoComplete="email" style={inputStyle} /></label>
            </div>

            <label style={labelStyle}>{t.f.preferred}<input name="preferred" type="text" placeholder={t.f.preferredPh} style={inputStyle} /></label>

            <label style={labelStyle}>{t.f.message}<textarea name="message" rows={3} style={{ padding: '12px', border: '1px solid #d6dce6', borderRadius: '6px', font: 'inherit', fontWeight: '400', resize: 'vertical' }} /></label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />

            {status.type === 'ok' && <p role="status" style={note('#e7f2ec', '#1f6b46')}>{status.text}</p>}
            {status.type === 'err' && <p role="alert" style={note('#f8e9e9', '#a23b3b')}>{status.text}</p>}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <p style={{ margin: '0', fontSize: '13px', color: '#586477' }}>{t.f.privacy}</p>
              <button type="submit" disabled={status.type === 'sending'} style={{ minHeight: '48px', padding: '0 28px', borderRadius: '6px', border: '0', background: '#173b6c', color: '#ffffff', font: 'inherit', fontSize: '15px', fontWeight: '600', cursor: 'pointer', opacity: status.type === 'sending' ? 0.6 : 1 }}>
                {status.type === 'sending' ? t.f.sending : t.f.send}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ---- Асуулт ---- */}
      <section className="sec" style={{ padding: '96px 0' }}>
        <div className="wrap cols2" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 2fr)', gap: '48px' }}>
          <h2 style={{ margin: '0', fontFamily: serif, fontWeight: '600', fontSize: '34px' }}>{t.faqTitle}</h2>
          <div style={{ borderTop: '1px solid #0d1b2a' }}>
            {t.faq.map(([q, a], i) => (
              <details key={q} open={i === 0} style={{ padding: '20px 0', borderBottom: '1px solid #d6dce6' }}>
                <summary style={{ fontWeight: '600', fontSize: '17px', cursor: 'pointer' }}>{q}</summary>
                <p style={{ margin: '10px 0 0', color: '#586477' }}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
