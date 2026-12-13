'use client';

import { useEffect, useMemo, useState } from 'react';

// "Уулзалт товлох" маягт дахь сул цаг сонгогч. Админ хэсэгт нэмсэн сул
// цагуудыг /api/slots-оос авч харуулна. Сул цаг байхгүй бол юу ч харуулахгүй.

const T = {
  mn: {
    legend: 'Уулзах цаг сонгох',
    hint: 'Тохирох цагаа сонгож шууд товлоно уу. Тохирох цаг байхгүй бол сонгохгүй үлдээгээрэй, бид холбогдож тохирно.',
    none: 'Цаг сонгохгүй — надтай холбогдож тохирно уу',
    dow: ['', 'Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба', 'Ням'],
    month: (m) => `${m}-р сар`,
    min: 'мин',
  },
  en: {
    legend: 'Pick a meeting time',
    hint: 'Choose a time that suits you to book it directly. If none fits, leave it unselected and we will arrange a time with you.',
    none: 'No time selected — please contact me to arrange one',
    dow: ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    month: (m) => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1],
    min: 'min',
  },
};

export default function SlotPicker({ lang = 'mn', value, onChange, reloadKey = 0 }) {
  const t = T[lang] || T.mn;
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    let alive = true;
    fetch('/api/slots', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return;
        const list = (d && d.slots) || [];
        setSlots(list);
        if (value && !list.some((s) => s.id === value)) onChange(null);
      })
      .catch(() => alive && setSlots([]));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  const days = useMemo(() => {
    const map = new Map();
    slots.forEach((s) => {
      if (!map.has(s.date)) map.set(s.date, []);
      map.get(s.date).push(s);
    });
    return [...map.entries()];
  }, [slots]);

  if (!slots.length) return null;

  const dayLabel = (date, dow) => {
    const [, m, d] = date.split('-').map(Number);
    return lang === 'en' ? `${t.dow[dow]}, ${t.month(m)} ${d}` : `${t.month(m)} ${d}, ${t.dow[dow]}`;
  };

  return (
    <fieldset className="tv-slots" style={{ margin: '0', padding: '0', border: '0' }}>
      <legend style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{t.legend}</legend>
      <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: '#586477' }}>{t.hint}</p>
      <div className="tv-slot-days">
        {days.map(([date, items]) => (
          <div key={date} className="tv-slot-day">
            <p className="tv-slot-date">{dayLabel(date, items[0].dow)}</p>
            <div className="tv-slot-times">
              {items.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={value === s.id}
                  onClick={() => onChange(value === s.id ? null : s.id)}
                  title={`${s.duration} ${t.min}`}
                >
                  {s.time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <label className="tv-slot-none">
        <input type="checkbox" checked={!value} onChange={() => onChange(null)} disabled={!value} />
        {t.none}
      </label>
    </fieldset>
  );
}

/** Сонгосон цагийн текст (амжилтын мэдээнд) */
export function slotText(lang, slot) {
  if (!slot) return '';
  return lang === 'en'
    ? ` Your meeting is booked for ${slot.date} at ${slot.time}.`
    : ` Уулзалт ${slot.date}, ${slot.time} цагт товлогдлоо.`;
}
