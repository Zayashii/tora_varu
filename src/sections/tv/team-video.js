'use client';

import { useState } from 'react';
import PropTypes from 'prop-types';

// ----------------------------------------------------------------------
// Баг хуудасны видео: Bloomberg TV Mongolia, #madeinmongolia — "Ултимэйт Солюшнс" ХХК.
// Хуудас хурдан ачаалагдахын тулд эхэндээ зөвхөн зураг харуулж, дарахад YouTube тоглуулагч ачаална.
// Видео солих бол VIDEO_ID-г, тоглох хэсгийг START, END (секундээр) өөрчилнө.

const VIDEO_ID = 'D-JaoYThrlU';
const START = 979; // 16:19
const END = 1320; // 22:00

const T = {
  mn: {
    label: 'ТОРА ВАРУ · БАГИЙН ГҮЙЦЭТГЭЛ',
    eyebrow: 'BLOOMBERG TV MONGOLIA · #MADEINMONGOLIA',
    title: '“Ултимэйт Солюшнс” ХХК',
    play: 'Видеог тоглуулах: Bloomberg TV Mongolia, “Ултимэйт Солюшнс” ХХК',
    iframe: 'Bloomberg TV Mongolia — “Ултимэйт Солюшнс” ХХК | #madeinmongolia',
    ticker: 'ГҮЙЦЭТГЭЛ',
    stats: [
      ['10', 'мэргэжилтэн'],
      ['6', 'мэргэшлийн чиглэл'],
      ['10+', 'жилийн туршлага'],
    ],
    caption: 'Bloomberg TV Mongolia-гийн #madeinmongolia нэвтрүүлэг: манай багийн хэрэгжүүлсэн Ultimate ERP шийдэл (16:19–22:00).',
    source: 'YouTube дээр үзэх',
  },
  en: {
    label: 'TORA VARU · TEAM IN ACTION',
    eyebrow: 'BLOOMBERG TV MONGOLIA · #MADEINMONGOLIA',
    title: 'Ultimate Solutions LLC',
    play: 'Play video: Bloomberg TV Mongolia, Ultimate Solutions LLC',
    iframe: 'Bloomberg TV Mongolia — Ultimate Solutions LLC | #madeinmongolia',
    ticker: 'TRACK RECORD',
    stats: [
      ['10', 'specialists'],
      ['6', 'areas of expertise'],
      ['10+', 'years of experience'],
    ],
    caption: 'Bloomberg TV Mongolia’s #madeinmongolia feature on the Ultimate ERP solution our team delivered (16:19–22:00, in Mongolian).',
    source: 'Watch on YouTube',
  },
};

export default function TeamVideo({ lang = 'mn', embedded = false }) {
  const t = T[lang] || T.mn;
  const [playing, setPlaying] = useState(false);
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`);

  const figure = (
        <figure className="tvv-figure">
          <div className="tvv-frame">
            {playing ? (
              <iframe
                className="tvv-iframe"
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&start=${START}&end=${END}&rel=0&modestbranding=1`}
                title={t.iframe}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button type="button" className="tvv-facade" onClick={() => setPlaying(true)} aria-label={t.play}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={poster}
                  alt=""
                  onError={() => setPoster(`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`)}
                  loading="lazy"
                  decoding="async"
                />
                <span className="tvv-shade" aria-hidden="true" />
                <span className="tvv-top" aria-hidden="true">
                  <span className="tvv-dot" />
                  {t.label}
                </span>
                <span className="tvv-copy" aria-hidden="true">
                  <span className="tvv-eyebrow">{t.eyebrow}</span>
                  <span className="tvv-title">{t.title}</span>
                </span>
                <span className="tvv-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="30" height="30">
                    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                  </svg>
                </span>
              </button>
            )}
          </div>

          <div className="tvv-ticker">
            <div className="tvv-ticker-label">{t.ticker}</div>
            {t.stats.map(([value, label]) => (
              <div key={label} className="tvv-stat">
                <span className="tvv-stat-label">{label}</span>
                <span className="tvv-stat-value">{value}</span>
              </div>
            ))}
          </div>

          <figcaption className="tvv-caption">
            <span>{t.caption}</span>
            <a href={`https://www.youtube.com/watch?v=${VIDEO_ID}&t=${START}s`} target="_blank" rel="noopener noreferrer">
              {t.source} ↗
            </a>
          </figcaption>
        </figure>
  );

  // embedded: Баг хуудасны дээд хэсгийн баруун баганад (гарчиг зүүн талд) байрлана.
  if (embedded) {
    return (
      <div className="tvv-side" aria-label={t.label}>
        {figure}
      </div>
    );
  }

  return (
    <section className="tvv" aria-label={t.label}>
      <div className="wrap">{figure}</div>
    </section>
  );
}

TeamVideo.propTypes = {
  lang: PropTypes.oneOf(['mn', 'en']),
  embedded: PropTypes.bool,
};
