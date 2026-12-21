import PropTypes from 'prop-types';

// Багийн хуудасны «Зөвлөхүүдийн зургаан чиглэл»: зүүн талд гарчиг ба зөвлөхийн тоо,
// баруун талд дүрс тэмдэгтэй 6 карт (2 багана).

const ICONS = [
  <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" /></>,
  <><circle cx="9" cy="8" r="3" /><path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5" /><circle cx="17" cy="9" r="2.4" /><path d="M16.5 14c2.7 0 4.5 1.6 4.5 4.5" /></>,
  <path d="M3 20h18M6 17v-5M11 17V7M16 17v-8" />,
  <><path d="M3 10v4h4l7 4V6l-7 4H3z" /><path d="M18 9a4 4 0 0 1 0 6" /></>,
  <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="9" y="15" width="6" height="6" rx="1" /><path d="M6 9v3h12V9M12 12v3" /></>,
  <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
];

const T = {
  mn: { title: 'Зөвлөхүүдийн зургаан чиглэл', lead: 'Төсөл бүрд эдгээр чиглэлээс хэрэгтэй мэргэжилтнийг л оролцуулна.', unit: 'зөвлөх', note: 'хүн цагаар ажилладаг' },
  en: { title: 'Six areas of consulting expertise', lead: 'Each project involves only the specialists it needs from these areas.', unit: 'consultants', note: 'working on an hourly basis' },
};

const serif = "'Source Serif 4', Georgia, serif";

export default function TeamAreas({ lang = 'mn', areas }) {
  const t = T[lang] || T.mn;
  return (
    <section className="sec" style={{ padding: '96px 0', background: '#0d1b2a', color: '#e9edf3' }}>
      <div className="wrap cols2" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1.7fr)', gap: '56px', alignItems: 'start' }}>
        <div>
          <h2 style={{ margin: '0', fontFamily: serif, fontWeight: '600', fontSize: '40px', lineHeight: '1.12', color: '#ffffff' }}>{t.title}</h2>
          <p style={{ margin: '16px 0 0', color: 'rgba(233,237,243,0.72)', maxWidth: '34ch' }}>{t.lead}</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginTop: '36px', paddingTop: '24px', borderTop: '1px solid rgba(233,237,243,0.16)' }}>
            <span style={{ fontFamily: serif, fontWeight: '600', fontSize: '72px', lineHeight: '1', color: '#d2ad6a' }}>8</span>
            <span style={{ display: 'grid', lineHeight: '1.35' }}>
              <span style={{ fontSize: '17px', fontWeight: '600', color: '#ffffff' }}>{t.unit}</span>
              <span style={{ fontSize: '14.5px', color: 'rgba(233,237,243,0.72)' }}>{t.note}</span>
            </span>
          </div>
        </div>
        <div className="cols2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '16px' }}>
          {areas.map((a, i) => (
            <div key={a.n} className="tm-dir" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(233,237,243,0.14)', borderRadius: '8px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'grid', placeItems: 'center', width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(210,173,106,0.14)', color: '#d2ad6a' }}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[i % ICONS.length]}
                  </svg>
                </span>
                <span style={{ fontFamily: serif, fontSize: '22px', color: 'rgba(210,173,106,0.8)' }}>{a.n}</span>
              </div>
              <h3 style={{ margin: '18px 0 6px', fontSize: '19px', color: '#ffffff' }}>{a.name}</h3>
              <p style={{ margin: '0', fontSize: '15px', color: 'rgba(233,237,243,0.72)' }}>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

TeamAreas.propTypes = {
  lang: PropTypes.oneOf(['mn', 'en']),
  areas: PropTypes.arrayOf(PropTypes.shape({ n: PropTypes.string, name: PropTypes.string, desc: PropTypes.string })).isRequired,
};
