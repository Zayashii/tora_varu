'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import './admin.css';

// Тора Вару — админ хэсэг (/admin): уулзалтын хүсэлтүүд ба сул цагийн удирдлага.

const STATUS = {
  new: { label: 'Шинэ', cls: 'st-new' },
  scheduled: { label: 'Товлосон', cls: 'st-scheduled' },
  done: { label: 'Болсон', cls: 'st-done' },
  cancelled: { label: 'Цуцалсан', cls: 'st-cancelled' },
};
const DOW = ['', 'Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба', 'Ням'];
const PRESET_TIMES = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
const DURATIONS = [30, 45, 60, 90, 120];

const ERRORS = {
  bad_credentials: 'Имэйл эсвэл нууц үг буруу байна.',
  missing_fields: 'Шаардлагатай талбаруудыг бөглөнө үү.',
  weak_password: 'Нууц үг дор хаяж 8 тэмдэгт байна.',
  bad_key: 'Тохиргооны түлхүүр буруу байна.',
  setup_disabled: 'Vercel дээр ADMIN_SETUP_KEY тохируулаагүй тул бүртгэл үүсгэх боломжгүй.',
  admin_secret_missing: 'Vercel дээр ADMIN_SECRET тохируулаагүй байна.',
  no_database: 'Өгөгдлийн сан (DATABASE_URL) холбогдоогүй байна.',
  db_error: 'Өгөгдлийн сантай холбогдоход алдаа гарлаа. Дахин оролдоно уу.',
  booked_or_missing: 'Энэ цаг захиалагдсан тул устгах боломжгүй.',
  forbidden: 'Хүсэлт зөвшөөрөгдсөнгүй.',
  slot_conflict: 'Тэр цагт өөр уулзалт товлогдсон тул сэргээх боломжгүй.',
  has_registrations: 'Бүртгэлтэй сургалтыг устгах боломжгүй. Оронд нь "Цуцалсан" болгоно уу.',
  past_date: 'Өнгөрсөн өдөр сонгосон байна.',
};
const errText = (code) => ERRORS[code] || 'Алдаа гарлаа. Дахин оролдоно уу.';

async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json', 'x-tv-admin': '1' },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  return { status: res.status, ok: res.ok && data.ok !== false, data };
}

const addMinutes = (time, min) => {
  const [h, m] = time.split(':').map(Number);
  const t = h * 60 + m + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

const todayUB = () => {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  return d.toISOString().slice(0, 10);
};

const dowOf = (dateStr) => {
  const d = new Date(`${dateStr}T00:00:00Z`).getUTCDay();
  return DOW[d === 0 ? 7 : d];
};

// ----------------------------------------------------------------------

export default function AdminApp() {
  const [state, setState] = useState({ loading: true, admin: null, config: null, gcal: null });

  const refreshMe = useCallback(async () => {
    const { data } = await api('/api/admin/me');
    setState({ loading: false, admin: data.admin || null, config: data.config || null, gcal: data.gcal || null });
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  const logout = async () => {
    await api('/api/admin/logout', { method: 'POST' });
    setState((s) => ({ ...s, admin: null }));
  };

  const fonts = (
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,600&display=swap"
    />
  );

  if (state.loading) return <div className="tva tva-center">{fonts}<p className="tva-muted">Ачааллаж байна…</p></div>;

  return (
    <div className="tva">
      {fonts}
      {state.config && (!state.config.database || !state.config.secret) && (
        <div className="tva-banner" role="alert">
          {!state.config.database && <p>Өгөгдлийн сан холбогдоогүй байна: Vercel → Storage хэсгээс Neon сан үүсгэж, энэ төсөлд холбоно уу (DATABASE_URL).</p>}
          {!state.config.secret && <p>ADMIN_SECRET орчны хувьсагч тохируулаагүй байна (дор хаяж 16 тэмдэгт).</p>}
        </div>
      )}
      {state.admin ? (
        <Dashboard admin={state.admin} gcal={state.gcal} onLogout={logout} onExpired={() => setState((s) => ({ ...s, admin: null }))} />
      ) : (
        <Login config={state.config} onDone={refreshMe} />
      )}
    </div>
  );
}

// ----------------------------------------------------------------------

function Login({ config, onDone }) {
  const [mode, setMode] = useState('login'); // login | setup
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    setBusy(true);
    setMsg(null);
    if (mode === 'login') {
      const { ok, data } = await api('/api/admin/login', {
        method: 'POST',
        body: { email: fd.get('email'), password: fd.get('password') },
      });
      setBusy(false);
      if (ok) onDone();
      else setMsg({ type: 'err', text: errText(data.error) });
    } else {
      const { ok, data } = await api('/api/admin/setup', {
        method: 'POST',
        body: { key: fd.get('key'), name: fd.get('name'), email: fd.get('email'), password: fd.get('password') },
      });
      setBusy(false);
      if (ok) {
        setMode('login');
        setMsg({ type: 'ok', text: data.created ? 'Бүртгэл үүслээ. Одоо нэвтэрнэ үү.' : 'Нууц үг шинэчлэгдлээ. Одоо нэвтэрнэ үү.' });
      } else setMsg({ type: 'err', text: errText(data.error) });
    }
  };

  return (
    <div className="tva-center">
      <form className="tva-card tva-login" onSubmit={submit}>
        <p className="tva-brand">Тора Вару · Админ</p>
        <h1>{mode === 'login' ? 'Нэвтрэх' : 'Админ бүртгэл үүсгэх'}</h1>
        {mode === 'setup' && (
          <>
            <p className="tva-muted">Vercel дээр тохируулсан ADMIN_SETUP_KEY түлхүүрийг оруулна. Ижил имэйлээр дахин бөглөвөл нууц үг шинэчлэгдэнэ.</p>
            <label>Тохиргооны түлхүүр<input name="key" type="password" required autoComplete="off" /></label>
            <label>Нэр<input name="name" type="text" required /></label>
          </>
        )}
        <label>Имэйл<input name="email" type="email" required autoComplete="username" /></label>
        <label>Нууц үг<input name="password" type="password" required minLength={mode === 'setup' ? 8 : undefined} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
        {msg && <p className={msg.type === 'ok' ? 'tva-ok' : 'tva-err'} role={msg.type === 'ok' ? 'status' : 'alert'}>{msg.text}</p>}
        <button type="submit" className="tva-btn" disabled={busy}>{busy ? 'Түр хүлээнэ үү…' : mode === 'login' ? 'Нэвтрэх' : 'Бүртгэл үүсгэх'}</button>
        {(mode === 'setup' || (config && config.setup)) && (
          <button type="button" className="tva-link" onClick={() => { setMode(mode === 'login' ? 'setup' : 'login'); setMsg(null); }}>
            {mode === 'login' ? 'Админ бүртгэл үүсгэх / нууц үг сэргээх' : '← Нэвтрэх хэсэг рүү буцах'}
          </button>
        )}
      </form>
    </div>
  );
}

// ----------------------------------------------------------------------

function Dashboard({ admin, gcal, onLogout, onExpired }) {
  const [tab, setTab] = useState('meetings');
  const [meetings, setMeetings] = useState(null);
  const [slots, setSlots] = useState(null);
  const [error, setError] = useState(null);

  const call = useCallback(
    async (...args) => {
      const r = await api(...args);
      if (r.status === 401) onExpired();
      return r;
    },
    [onExpired]
  );

  const loadMeetings = useCallback(async () => {
    const { ok, data } = await call('/api/admin/meetings');
    if (ok) setMeetings(data.meetings);
    else setError(errText(data.error));
  }, [call]);

  const loadSlots = useCallback(async () => {
    const { ok, data } = await call('/api/admin/slots');
    if (ok) setSlots(data.slots);
    else setError(errText(data.error));
  }, [call]);

  useEffect(() => {
    loadMeetings();
    loadSlots();
  }, [loadMeetings, loadSlots]);

  const newCount = meetings ? meetings.filter((m) => m.status === 'new').length : 0;
  const freeCount = slots ? slots.filter((s) => !s.meetingId && !s.past).length : 0;

  return (
    <>
      <header className="tva-top">
        <div className="tva-wrap tva-top-in">
          <p className="tva-brand">Тора Вару · Админ</p>
          <div className="tva-top-right">
            <span className="tva-muted">{admin.name || admin.email}</span>
            <a href="/" className="tva-link">Сайт руу</a>
            <button type="button" className="tva-btn-ghost" onClick={onLogout}>Гарах</button>
          </div>
        </div>
      </header>
      <main className="tva-wrap">
        <nav className="tva-tabs" aria-label="Админ цэс">
          <button type="button" aria-pressed={tab === 'meetings'} onClick={() => setTab('meetings')}>
            Уулзалтын хүсэлтүүд{newCount > 0 && <span className="tva-count">{newCount}</span>}
          </button>
          <button type="button" aria-pressed={tab === 'slots'} onClick={() => setTab('slots')}>
            Сул цаг{slots && <span className="tva-count tva-count-soft">{freeCount}</span>}
          </button>
          <button type="button" aria-pressed={tab === 'training'} onClick={() => setTab('training')}>
            Сургалт
          </button>
        </nav>
        {error && <p className="tva-err" role="alert">{error}</p>}
        {tab === 'meetings' && (
          <Meetings meetings={meetings} call={call} reload={() => { loadMeetings(); loadSlots(); }} setMeetings={setMeetings} />
        )}
        {tab === 'slots' && <Slots slots={slots} call={call} reload={loadSlots} gcal={gcal} />}
        {tab === 'training' && <TrainingAdmin call={call} gcal={gcal} />}
      </main>
    </>
  );
}

// ----------------------------------------------------------------------

function Meetings({ meetings, call, reload, setMeetings }) {
  const [filter, setFilter] = useState('active');
  const [q, setQ] = useState('');

  const counts = useMemo(() => {
    const c = { all: 0, active: 0, new: 0, scheduled: 0, done: 0, cancelled: 0 };
    (meetings || []).forEach((m) => {
      c.all += 1;
      c[m.status] = (c[m.status] || 0) + 1;
      if (m.status === 'new' || m.status === 'scheduled') c.active += 1;
    });
    return c;
  }, [meetings]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (meetings || []).filter((m) => {
      if (filter === 'active' && !(m.status === 'new' || m.status === 'scheduled')) return false;
      if (filter !== 'active' && filter !== 'all' && m.status !== filter) return false;
      if (!needle) return true;
      return [m.name, m.phone, m.email, m.regno, m.service].some((v) => String(v || '').toLowerCase().includes(needle));
    });
  }, [meetings, filter, q]);

  const update = async (id, patch) => {
    const { ok, data } = await call(`/api/admin/meetings/${id}`, { method: 'PATCH', body: patch });
    if (!ok) {
      window.alert(errText(data.error));
      return false;
    }
    if (patch.status === 'cancelled') reload();
    else setMeetings((all) => all.map((m) => (m.id === id ? { ...m, ...data.meeting } : m)));
    return true;
  };

  const FILTERS = [
    ['active', 'Идэвхтэй'],
    ['new', 'Шинэ'],
    ['scheduled', 'Товлосон'],
    ['done', 'Болсон'],
    ['cancelled', 'Цуцалсан'],
    ['all', 'Бүгд'],
  ];

  return (
    <section>
      <div className="tva-toolbar">
        <div className="tva-chips">
          {FILTERS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label} <span>{counts[id] || 0}</span>
            </button>
          ))}
        </div>
        <input className="tva-search" type="search" placeholder="Нэр, утас, имэйлээр хайх" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {!meetings && <p className="tva-muted">Ачааллаж байна…</p>}
      {meetings && !list.length && <p className="tva-empty">Энд харуулах хүсэлт алга.</p>}
      <div className="tva-list">
        {list.map((m) => (
          <MeetingCard key={m.id} m={m} onUpdate={update} />
        ))}
      </div>
    </section>
  );
}

function MeetingCard({ m, onUpdate }) {
  const [note, setNote] = useState(m.note || '');
  const [saving, setSaving] = useState(false);
  const dirty = note !== (m.note || '');
  const st = STATUS[m.status] || STATUS.new;

  const changeStatus = async (e) => {
    const status = e.target.value;
    if (status === 'cancelled' && m.slot_id && !window.confirm('Цуцлахад сонгосон цаг сул болж, бусад хүн авах боломжтой болно. Үргэлжлүүлэх үү?')) {
      e.target.value = m.status;
      return;
    }
    await onUpdate(m.id, { status });
  };

  const saveNote = async () => {
    setSaving(true);
    await onUpdate(m.id, { note });
    setSaving(false);
  };

  return (
    <article className={`tva-card tva-meeting ${st.cls}`}>
      <div className="tva-meeting-head">
        <div>
          <h3>{m.name}</h3>
          <p className="tva-muted">
            {m.kind === 'person' ? 'Хувь хүн' : 'Байгууллага'}
            {m.regno ? ` · РД ${m.regno}` : ''} · Ирсэн {m.created}
            {m.lang === 'en' ? ' · EN' : ''}
          </p>
        </div>
        <label className="tva-status">
          <span className="tva-sr">Төлөв</span>
          <select value={m.status} onChange={changeStatus} className={st.cls}>
            {Object.entries(STATUS).map(([id, s]) => (
              <option key={id} value={id}>{s.label}</option>
            ))}
          </select>
        </label>
      </div>
      {m.slot_date ? (
        <p className="tva-slot">
          <strong>Товлосон цаг:</strong> {m.slot_date} ({dowOf(m.slot_date)}) {m.slot_time}–{addMinutes(m.slot_time, m.slot_duration || 60)}
          {m.in_calendar && <span className="tva-badge tva-badge-free tva-cal">Календарт нэмэгдсэн</span>}
        </p>
      ) : (
        <p className="tva-slot tva-slot-none">Цаг сонгоогүй — холбогдож тохирно</p>
      )}
      <dl className="tva-facts">
        <div><dt>Утас</dt><dd><a href={`tel:${m.phone}`}>{m.phone}</a></dd></div>
        <div><dt>Имэйл</dt><dd><a href={`mailto:${m.email}`}>{m.email}</a></dd></div>
        <div><dt>Үйлчилгээ</dt><dd>{m.service || '—'}</dd></div>
      </dl>
      {m.message && <p className="tva-message">{m.message}</p>}
      <div className="tva-note">
        <label>
          <span>Дотоод тэмдэглэл</span>
          <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Жишээ нь: утсаар ярьсан, санал илгээх…" />
        </label>
        {dirty && <button type="button" className="tva-btn tva-btn-sm" onClick={saveNote} disabled={saving}>{saving ? 'Хадгалж байна…' : 'Хадгалах'}</button>}
      </div>
    </article>
  );
}

// ----------------------------------------------------------------------

function Slots({ slots, call, reload, gcal }) {
  const [date, setDate] = useState(todayUB());
  const [times, setTimes] = useState(['10:00', '14:00']);
  const [custom, setCustom] = useState('');
  const [duration, setDuration] = useState(60);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const toggle = (t) => setTimes((all) => (all.includes(t) ? all.filter((x) => x !== t) : [...all, t].sort()));
  const addCustom = () => {
    if (/^([01]\d|2[0-3]):[0-5]\d$/.test(custom) && !times.includes(custom)) setTimes((all) => [...all, custom].sort());
    setCustom('');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!times.length) return;
    setBusy(true);
    setMsg(null);
    const { ok, data } = await call('/api/admin/slots', { method: 'POST', body: { date, times, duration } });
    setBusy(false);
    if (ok) {
      setMsg({
        type: 'ok',
        text: `${data.added} цаг нэмэгдлээ.${data.skipped ? ` ${data.skipped} нь өнгөрсөн эсвэл аль хэдийн байсан тул алгаслаа.` : ''}`,
      });
      reload();
    } else setMsg({ type: 'err', text: errText(data.error) });
  };

  const remove = async (id) => {
    const { ok, data } = await call(`/api/admin/slots/${id}`, { method: 'DELETE' });
    if (ok) reload();
    else window.alert(errText(data.error));
  };

  const groups = useMemo(() => {
    const map = new Map();
    (slots || []).forEach((s) => {
      if (!map.has(s.date)) map.set(s.date, []);
      map.get(s.date).push(s);
    });
    return [...map.entries()];
  }, [slots]);

  return (
    <section className="tva-slots">
      <form className="tva-card tva-addslots" onSubmit={submit}>
        <h2>Сул цаг нэмэх</h2>
        <p className="tva-muted">Ажлын цагаас гадуурх эсвэл онцгой цаг нэмэх бол энд нэмнэ. Эдгээр цаг "Уулзалт товлох" хуудсанд харагдаж, хүмүүс шууд сонгож авна. Цаг бүгд Улаанбаатарын цагаар.</p>
        <div className="tva-addgrid">
          <label>Өдөр<input type="date" value={date} min={todayUB()} onChange={(e) => setDate(e.target.value)} required /></label>
          <label>Үргэлжлэх хугацаа
            <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
              {DURATIONS.map((d) => <option key={d} value={d}>{d} минут</option>)}
            </select>
          </label>
        </div>
        <fieldset>
          <legend>Эхлэх цагууд {date && <span className="tva-muted">· {date}, {dowOf(date)}</span>}</legend>
          <div className="tva-chips">
            {[...new Set([...PRESET_TIMES, ...times])].sort().map((t) => (
              <button key={t} type="button" aria-pressed={times.includes(t)} onClick={() => toggle(t)}>{t}</button>
            ))}
            <span className="tva-custom">
              <input type="time" value={custom} onChange={(e) => setCustom(e.target.value)} aria-label="Өөр цаг" />
              <button type="button" className="tva-btn-ghost" onClick={addCustom}>+ Нэмэх</button>
            </span>
          </div>
        </fieldset>
        {msg && <p className={msg.type === 'ok' ? 'tva-ok' : 'tva-err'}>{msg.text}</p>}
        <button type="submit" className="tva-btn" disabled={busy || !times.length}>
          {busy ? 'Нэмж байна…' : `${times.length} цаг нэмэх`}
        </button>
      </form>

      <div>
        <CalendarStatus gcal={gcal} />
        <h2 className="tva-h2">Гараар нэмсэн цагууд</h2>
        {!slots && <p className="tva-muted">Ачааллаж байна…</p>}
        {slots && !groups.length && <p className="tva-empty">Сул цаг алга. Зүүн талын маягтаар нэмнэ үү.</p>}
        {groups.map(([d, items]) => (
          <div key={d} className="tva-day">
            <h3>{d} · {DOW[items[0].dow]}</h3>
            <ul>
              {items.map((s) => (
                <li key={s.id} className={s.meetingId ? 'is-booked' : s.past ? 'is-past' : ''}>
                  <span className="tva-time">{s.time}–{addMinutes(s.time, s.duration)}</span>
                  {s.meetingId ? (
                    <span className="tva-badge tva-badge-booked">Захиалсан · {s.meetingName}</span>
                  ) : s.past ? (
                    <span className="tva-badge">Өнгөрсөн</span>
                  ) : (
                    <span className="tva-badge tva-badge-free">Сул</span>
                  )}
                  {!s.meetingId && (
                    <button type="button" className="tva-x" onClick={() => remove(s.id)} aria-label={`${d} ${s.time} цагийг устгах`}>Устгах</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------

const DAY_SHORT = ['', 'Да', 'Мя', 'Лх', 'Пү', 'Ба', 'Бя', 'Ня'];

function CalendarStatus({ gcal }) {
  if (!gcal) return null;
  if (!gcal.configured) {
    return (
      <div className="tva-card tva-cal-card">
        <p className="tva-cal-title">Google Calendar холбогдоогүй</p>
        <p className="tva-muted">Одоогоор зөвхөн гараар нэмсэн цагууд сайтад харагдана.{gcal.account ? ` Календараа ${gcal.account} хаягтай хуваалцаж, Vercel дээр GCAL_CALENDAR_IDS тохируулна уу.` : ' Vercel дээр GOOGLE_SERVICE_ACCOUNT_JSON, GCAL_CALENDAR_IDS тохируулна уу.'}</p>
      </div>
    );
  }
  if (!gcal.ok) {
    return (
      <div className="tva-card tva-cal-card is-error">
        <p className="tva-cal-title">Google Calendar-ийг уншиж чадсангүй</p>
        <p className="tva-muted">Календарь бүрийг <strong>{gcal.account}</strong> хаягтай "Make changes to events" эрхтэйгээр хуваалцсан эсэхийг шалгана уу. Энэ хооронд зөвхөн гараар нэмсэн цагууд харагдана.</p>
        <p className="tva-muted tva-small">{gcal.error}</p>
      </div>
    );
  }
  const w = gcal.work || {};
  const days = (w.days || []).sort().map((d) => DAY_SHORT[d]).join(', ');
  const hours = (w.hours || []).map((h) => `${String(h).padStart(2, '0')}:00`).join(', ');
  return (
    <div className="tva-card tva-cal-card is-ok">
      <p className="tva-cal-title">Google Calendar холбогдсон</p>
      <p className="tva-muted">
        {gcal.calendars.join(', ')} календарийн завгүй цагийг хасаад ажлын цагаас ({days}; {hours}; {w.minutes} мин) сул цагийг сайтад автоматаар санал болгоно.
        Захиалсан уулзалт календарт автоматаар нэмэгдэнэ.
      </p>
    </div>
  );
}

// ----------------------------------------------------------------------
// Үнэгүй сургалт: сургалтын өдрүүд ба бүртгэлүүд

const TR_FORMAT = { '4h': '4 цаг · удирдлага', '8h': '8 цаг · удирдлага + IT' };
const TR_STATUS = { open: 'Бүртгэл нээлттэй', closed: 'Бүртгэл хаасан', cancelled: 'Цуцалсан' };
const REG_STATUS = { new: 'Шинэ', confirmed: 'Баталгаажсан', attended: 'Оролцсон', cancelled: 'Цуцалсан' };
const DEFAULT_LOCATION = 'Тора Вару оффис, Гаруда бизнес төв, 5 давхар';

function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function TrainingAdmin({ call, gcal }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ date: '', time: '09:00', format: '4h', location: DEFAULT_LOCATION, seats: 20, note: '' });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { ok, data: d } = await call('/api/admin/trainings');
    if (ok) setData(d);
    else setError(errText(d.error));
  }, [call]);

  useEffect(() => {
    load();
  }, [load]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const create = async (event) => {
    event.preventDefault();
    setBusy(true);
    setMsg(null);
    const { ok, data: d } = await call('/api/admin/trainings', { method: 'POST', body: form });
    setBusy(false);
    if (ok) {
      setMsg({ type: 'ok', text: `Сургалт нэмэгдлээ.${gcal && gcal.ok ? ' Хоёулангийн календарт нэмэгдэж, уулзалтын сул цагаас хасагдана.' : ''}` });
      setForm((f) => ({ ...f, date: '', note: '' }));
      load();
    } else setMsg({ type: 'err', text: errText(d.error) });
  };

  const patchTraining = async (id, body) => {
    if (body.status === 'cancelled' && !window.confirm('Сургалтыг цуцлах уу? Календараас устгагдаж, сайтад харагдахаа болино. Бүртгүүлсэн байгууллагуудад та өөрөө мэдэгдэнэ үү.')) return;
    const { ok, data: d } = await call(`/api/admin/trainings/${id}`, { method: 'PATCH', body });
    if (ok) load();
    else window.alert(errText(d.error));
  };

  const removeTraining = async (id) => {
    if (!window.confirm('Энэ сургалтыг устгах уу?')) return;
    const { ok, data: d } = await call(`/api/admin/trainings/${id}`, { method: 'DELETE' });
    if (ok) load();
    else window.alert(errText(d.error));
  };

  const patchReg = async (id, body) => {
    const { ok, data: d } = await call(`/api/admin/training-regs/${id}`, { method: 'PATCH', body });
    if (ok) load();
    else window.alert(errText(d.error));
    return ok;
  };

  const exportCsv = () => {
    const byId = new Map((data.trainings || []).map((t) => [t.id, t]));
    const head = ['Бүртгүүлсэн', 'Сургалтын өдөр', 'Хувилбар', 'Байгууллага', 'Холбогдох хүн', 'Албан тушаал', 'Утас', 'Имэйл', 'Хүний тоо', 'Хүссэн өдөр', 'Хүлээлт', 'Төлөв', 'Тэмдэглэл'];
    const rows = data.regs.map((r) => {
      const t = byId.get(r.training_id);
      return [r.created, t ? `${t.date} ${t.time}` : 'Тохиролцоно', TR_FORMAT[r.format] || '', r.org, r.contact, r.position, r.phone, r.email, r.participants, r.preferred, r.message, REG_STATUS[r.status] || r.status, r.note];
    });
    const csv = '\uFEFF' + [head, ...rows].map((row) => row.map(csvCell).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `toravaru-surgalt-${todayUB()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (error) return <p className="tva-err">{error}</p>;
  if (!data) return <p className="tva-muted">Ачааллаж байна…</p>;

  const open = data.trainings.filter((t) => t.status !== 'cancelled' && !t.past);
  const unassigned = data.regs.filter((r) => !r.training_id);

  return (
    <section className="tva-slots">
      <form className="tva-card tva-addslots" onSubmit={create}>
        <h2>Сургалтын өдөр нэмэх</h2>
        <p className="tva-muted">Нэмсэн сургалт toravaru.mn/training хуудсанд харагдаж, байгууллагууд шууд бүртгүүлнэ. Үлдсэн суудлыг автоматаар тооцно.</p>
        <div className="tva-addgrid">
          <label>Өдөр<input type="date" value={form.date} min={todayUB()} onChange={set('date')} required /></label>
          <label>Эхлэх цаг<input type="time" value={form.time} onChange={set('time')} required /></label>
        </div>
        <label>Хувилбар
          <select value={form.format} onChange={(e) => setForm((f) => ({ ...f, format: e.target.value, seats: e.target.value === '8h' ? 24 : 20 }))}>
            <option value="4h">4 цаг · удирдлагын баг (8–20 хүн)</option>
            <option value="8h">8 цаг · удирдлага + IT баг (10–24 хүн, үдийн цайтай)</option>
          </select>
        </label>
        <label>Байршил<input type="text" value={form.location} onChange={set('location')} /></label>
        <div className="tva-addgrid">
          <label>Суудлын тоо<input type="number" min="1" max="200" value={form.seats} onChange={set('seats')} /></label>
          <label>Тэмдэглэл (сайтад харагдана)<input type="text" value={form.note} onChange={set('note')} placeholder="Заавал биш" /></label>
        </div>
        {msg && <p className={msg.type === 'ok' ? 'tva-ok' : 'tva-err'}>{msg.text}</p>}
        <button type="submit" className="tva-btn" disabled={busy || !form.date}>{busy ? 'Нэмж байна…' : 'Сургалт нэмэх'}</button>
      </form>

      <div>
        <div className="tva-tr-head">
          <h2 className="tva-h2">Сургалтууд ба бүртгэл</h2>
          {data.regs.length > 0 && <button type="button" className="tva-btn-ghost" onClick={exportCsv}>Excel (CSV) татах</button>}
        </div>

        {unassigned.length > 0 && (
          <div className="tva-card tva-tr">
            <div className="tva-tr-top">
              <div>
                <h3>Өдөр тохиролцох хүсэлтүүд</h3>
                <p className="tva-muted">Танай байгууллагад тусад нь эсвэл өөр өдөр хүссэн. Сургалтын өдөр нэмээд энд оноож болно.</p>
              </div>
            </div>
            <RegList regs={unassigned} sessions={open} onPatch={patchReg} showPreferred />
          </div>
        )}

        {!data.trainings.length && !unassigned.length && <p className="tva-empty">Сургалт алга. Зүүн талын маягтаар эхний сургалтаа нэмнэ үү.</p>}

        {data.trainings.map((t) => {
          const regs = data.regs.filter((r) => r.training_id === t.id);
          return (
            <div key={t.id} className={`tva-card tva-tr${t.status === 'cancelled' || t.past ? ' is-dim' : ''}`}>
              <div className="tva-tr-top">
                <div>
                  <h3>{t.date} ({DOW[t.dow]}) · {t.time}–{t.endTime}</h3>
                  <p className="tva-muted">{TR_FORMAT[t.format]} · {t.location || 'Байршил тодорхойгүй'}{t.inCalendar ? ' · Календарт нэмэгдсэн' : ''}{t.past ? ' · Өнгөрсөн' : ''}</p>
                </div>
                <div className="tva-tr-meta">
                  <span className={`tva-badge ${t.seatsLeft > 0 ? 'tva-badge-free' : ''}`}>{t.taken}/{t.seats} суудал</span>
                  <select value={t.status} onChange={(e) => patchTraining(t.id, { status: e.target.value })} aria-label="Сургалтын төлөв">
                    {Object.entries(TR_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                  {t.regs === 0 && <button type="button" className="tva-x" onClick={() => removeTraining(t.id)}>Устгах</button>}
                </div>
              </div>
              {regs.length ? <RegList regs={regs} sessions={open} onPatch={patchReg} /> : <p className="tva-muted">Бүртгэл алга.</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function RegList({ regs, sessions, onPatch, showPreferred }) {
  return (
    <ul className="tva-regs">
      {regs.map((r) => (
        <RegRow key={r.id} r={r} sessions={sessions} onPatch={onPatch} showPreferred={showPreferred} />
      ))}
    </ul>
  );
}

function RegRow({ r, sessions, onPatch, showPreferred }) {
  const [note, setNote] = useState(r.note || '');
  const dirty = note !== (r.note || '');
  return (
    <li className={r.status === 'cancelled' ? 'is-dim' : ''}>
      <div className="tva-reg-main">
        <strong>{r.org}</strong> · {r.participants} хүн
        <span className="tva-muted"> · {r.contact}{r.position ? `, ${r.position}` : ''} · <a href={`tel:${r.phone}`}>{r.phone}</a> · <a href={`mailto:${r.email}`}>{r.email}</a> · {r.created}</span>
        {showPreferred && (
          <span className="tva-muted"> · {TR_FORMAT[r.format] || 'Хувилбар сонгоогүй'}{r.preferred ? ` · Хүссэн: ${r.preferred}` : ''}</span>
        )}
        {r.message && <p className="tva-reg-msg">{r.message}</p>}
      </div>
      <div className="tva-reg-actions">
        <select value={r.status} onChange={(e) => onPatch(r.id, { status: e.target.value })} aria-label="Бүртгэлийн төлөв">
          {Object.entries(REG_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        {showPreferred && sessions.length > 0 && (
          <select value="" onChange={(e) => e.target.value && onPatch(r.id, { trainingId: e.target.value, status: 'confirmed' })} aria-label="Сургалтад оноох">
            <option value="">Сургалтад оноох…</option>
            {sessions.map((s) => <option key={s.id} value={s.id}>{s.date} {s.time} · {s.format === '8h' ? '8ц' : '4ц'} · {s.seatsLeft} сул</option>)}
          </select>
        )}
        <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Тэмдэглэл" aria-label="Тэмдэглэл" />
        {dirty && <button type="button" className="tva-btn tva-btn-sm" onClick={() => onPatch(r.id, { note })}>Хадгалах</button>}
      </div>
    </li>
  );
}
