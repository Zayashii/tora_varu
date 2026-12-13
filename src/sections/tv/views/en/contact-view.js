'use client';

import { useState } from 'react';

import SlotPicker, { slotText } from '../../slot-picker';

const KINDS = [
  { id: 'org', label: 'Organisation' },
  { id: 'person', label: 'Individual' },
];

const SERVICES = [
  'System diagnostic',
  'Business strategy',
  'Business model',
  'Business processes',
  'HR, productivity and KPIs',
  'Change management',
  'System requirements and architecture',
  'Digitalisation and implementation',
  'Not sure yet — I’d like advice',
];

const kindBase = { minHeight: '44px', padding: '0 18px', borderRadius: '6px', fontFamily: 'inherit', fontSize: '15px', fontWeight: '400', cursor: 'pointer' };
const kindOn = { ...kindBase, border: '1px solid #173b6c', background: '#173b6c', color: '#ffffff', fontWeight: '600' };
const kindOff = { ...kindBase, border: '1px solid #d6dce6', background: '#ffffff', color: '#0d1b2a' };
const labelStyle = { display: 'grid', gap: '6px', fontSize: '14px', fontWeight: '600' };
const inputStyle = { minHeight: '46px', padding: '0 12px', border: '1px solid #d6dce6', borderRadius: '6px', font: 'inherit', fontWeight: '400' };

// ----------------------------------------------------------------------

export default function EnContactView() {
  const [kind, setKind] = useState('org');
  const [status, setStatus] = useState('idle'); // idle | sending | ok | invalid | error
  const [slotId, setSlotId] = useState(null);
  const [booked, setBooked] = useState(null);
  const [slotsKey, setSlotsKey] = useState(0);
  const org = kind === 'org';

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus('invalid');
      return;
    }
    const fd = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/api/meeting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: org ? 'company' : 'person',
          name: fd.get('name'),
          regno: fd.get('regno'),
          phone: fd.get('phone'),
          email: fd.get('email'),
          service: fd.get('service'),
          message: fd.get('message'),
          lang: 'en',
          slotId,
        }),
      });
      if (res.status === 422) {
        setStatus('invalid');
        return;
      }
      if (res.status === 409) {
        setSlotId(null);
        setSlotsKey((k) => k + 1);
        setStatus('taken');
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const out = await res.json().catch(() => ({}));
      form.reset();
      setBooked(out.slot || null);
      setSlotId(null);
      setSlotsKey((k) => k + 1);
      setStatus('ok');
    } catch (e) {
      setStatus('error');
    }
  };

  return (
    <>
      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.3fr)", gap: "64px", alignItems: "start" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Contact</p>
      <h1 className="h1" style={{ margin: "0 0 20px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 56px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Book an introductory meeting</h1>
      <p style={{ margin: "0 0 40px", fontSize: "18px", color: "#586477" }}>Briefly describe your challenge or goal. We will get back to you within one business day to arrange a meeting.</p>
      <dl style={{ margin: "0", display: "grid", gap: "20px", fontSize: "15.5px" }}>
      <div><dt style={{ fontSize: "13px", color: "#586477" }}>Email</dt><dd style={{ margin: "2px 0 0" }}><a href="mailto:munkhzaya@toravaru.mn">munkhzaya@toravaru.mn</a></dd></div>
      <div><dt style={{ fontSize: "13px", color: "#586477" }}>Phone</dt><dd style={{ margin: "2px 0 0" }}>+976 9995 4236 · B. Munkhzaya<br />+976 8003 7040 · V. Baldandorj</dd></div>
      <div><dt style={{ fontSize: "13px", color: "#586477" }}>Address</dt><dd style={{ margin: "2px 0 0" }}>Room 506, 5th floor, Garuda Business Center, Usnii Street, 2nd khoroo, Sukhbaatar District, Ulaanbaatar, Mongolia</dd></div>
      </dl>
      <div style={{ marginTop: "32px" }}><iframe title="Tora Varu — Garuda Business Center location" src="https://www.google.com/maps?q=47.910524,106.907805&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ display: "block", width: "100%", height: "260px", border: "1px solid #d6dce6", borderRadius: "6px" }} /><a href="https://maps.app.goo.gl/XZFkpf6MKUcSeLDP7" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "10px", fontSize: "14px", fontWeight: "600" }}>Open in Google Maps ↗</a></div>
      </div>

      <form onSubmit={onSubmit} noValidate style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "40px", display: "grid", gap: "20px" }}>
      <fieldset style={{ margin: "0", padding: "0", border: "0" }}>
      <legend style={{ fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>You are</legend>
      <div style={{ display: "flex", gap: "8px" }}>
      {KINDS.map((k) => (
      <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)} style={kind === k.id ? kindOn : kindOff}>{k.label}</button>
      ))}
      </div>
      </fieldset>
      <div className="f2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
      <label style={labelStyle}>{org ? "Organisation name" : "Full name"}<input name="name" type="text" required autoComplete={org ? "organization" : "name"} style={inputStyle} /></label>
      <label style={labelStyle}>{org ? "Registration number" : "Registration number (optional)"}<input name="regno" type="text" required={org} style={inputStyle} /></label>
      <label style={labelStyle}>Phone<input name="phone" type="tel" required autoComplete="tel" style={inputStyle} /></label>
      <label style={labelStyle}>Email<input name="email" type="email" required autoComplete="email" style={inputStyle} /></label>
      </div>
      <label style={labelStyle}>Service of interest
      <select name="service" defaultValue={SERVICES[0]} style={{ ...inputStyle, background: "#ffffff" }}>
      {SERVICES.map((s) => (
      <option key={s}>{s}</option>
      ))}
      </select>
      </label>
      <label style={labelStyle}>Challenge or goal<textarea name="message" rows={5} style={{ padding: "12px", border: "1px solid #d6dce6", borderRadius: "6px", font: "inherit", fontWeight: "400", resize: "vertical" }} /></label>
      <SlotPicker lang="en" value={slotId} onChange={setSlotId} reloadKey={slotsKey} />
      {status === 'ok' && (
      <p role="status" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#e7f2ec", color: "#1f6b46", fontSize: "15px" }}>Thank you! We have received your request and will contact you within one business day.{slotText('en', booked)}</p>
      )}
      {status === 'invalid' && (
      <p role="alert" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#f8e9e9", color: "#a23b3b", fontSize: "15px" }}>Please fill in your name, phone, email{org ? " and registration number" : ""} correctly.</p>
      )}
      {status === 'taken' && (
      <p role="alert" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#fdf3e2", color: "#7a5a22", fontSize: "15px" }}>Someone has just booked the time you picked. Please choose another time and send again.</p>
      )}
      {status === 'error' && (
      <p role="alert" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#f8e9e9", color: "#a23b3b", fontSize: "15px" }}>Could not send. Please email <a href="mailto:munkhzaya@toravaru.mn">munkhzaya@toravaru.mn</a> or call +976 9995 4236.</p>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
      <p style={{ margin: "0", fontSize: "13px", color: "#586477" }}>We only use your details to get in touch with you.</p>
      <button type="submit" disabled={status === 'sending'} style={{ minHeight: "48px", padding: "0 28px", borderRadius: "6px", border: "0", background: "#173b6c", color: "#ffffff", font: "inherit", fontSize: "15px", fontWeight: "600", cursor: "pointer", opacity: status === 'sending' ? 0.6 : 1 }}>{status === 'sending' ? "Sending…" : "Send"}</button>
      </div>
      </form>
      </div>
      </section>
    </>
  );
}
