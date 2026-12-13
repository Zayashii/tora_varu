'use client';

import { useState } from 'react';

import SlotPicker, { slotText } from '../slot-picker';

const KINDS = [
  { id: 'org', label: 'Байгууллага' },
  { id: 'person', label: 'Хувь хүн' },
];

const SERVICES = [
  'Системийн оношилгоо',
  'Бизнесийн стратеги',
  'Бизнес модель',
  'Бизнес процесс',
  'Хүний нөөц, бүтээмж, KPI',
  'Өөрчлөлтийн менежмент',
  'Системийн шаардлага, архитектур',
  'Цахимжуулалт, нэвтрүүлэлт',
  'Тодорхойгүй, зөвлөгөө авах',
];

const kindBase = { minHeight: '44px', padding: '0 18px', borderRadius: '6px', fontFamily: 'inherit', fontSize: '15px', fontWeight: '400', cursor: 'pointer' };
const kindOn = { ...kindBase, border: '1px solid #173b6c', background: '#173b6c', color: '#ffffff', fontWeight: '600' };
const kindOff = { ...kindBase, border: '1px solid #d6dce6', background: '#ffffff', color: '#0d1b2a' };
const labelStyle = { display: 'grid', gap: '6px', fontSize: '14px', fontWeight: '600' };
const inputStyle = { minHeight: '46px', padding: '0 12px', border: '1px solid #d6dce6', borderRadius: '6px', font: 'inherit', fontWeight: '400' };

// ----------------------------------------------------------------------

export default function ContactView() {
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
          lang: 'mn',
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
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Холбоо барих</p>
      <h1 className="h1" style={{ margin: "0 0 20px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 56px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Танилцах уулзалт товлох</h1>
      <p style={{ margin: "0 0 40px", fontSize: "18px", color: "#586477" }}>Асуудал, зорилгоо товч бичээрэй. Бид ажлын нэг өдөрт багтаан холбогдож, уулзалтын цаг тохирно.</p>
      <dl style={{ margin: "0", display: "grid", gap: "20px", fontSize: "15.5px" }}>
      <div><dt style={{ fontSize: "13px", color: "#586477" }}>Имэйл</dt><dd style={{ margin: "2px 0 0" }}><a href="mailto:munkhzaya@toravaru.mn">munkhzaya@toravaru.mn</a></dd></div>
      <div><dt style={{ fontSize: "13px", color: "#586477" }}>Утас</dt><dd style={{ margin: "2px 0 0" }}>9995 4236 · Б.Мөнхзаяа<br />8003 7040 · В.Балдандорж</dd></div>
      <div><dt style={{ fontSize: "13px", color: "#586477" }}>Хаяг</dt><dd style={{ margin: "2px 0 0" }}>Улаанбаатар, Сүхбаатар дүүрэг, 2-р хороо, Усны гудамж, Гаруда бизнес төв, 5 давхар, 506 тоот</dd></div>
      </dl>
      <div style={{ marginTop: "32px" }}><iframe title="Тора Вару — Гаруда бизнес төв, байршил" src="https://www.google.com/maps?q=47.910524,106.907805&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ display: "block", width: "100%", height: "260px", border: "1px solid #d6dce6", borderRadius: "6px" }} /><a href="https://maps.app.goo.gl/XZFkpf6MKUcSeLDP7" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "10px", fontSize: "14px", fontWeight: "600" }}>Google Maps-д нээх ↗</a></div>
      </div>

      <form onSubmit={onSubmit} noValidate style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "40px", display: "grid", gap: "20px" }}>
      <fieldset style={{ margin: "0", padding: "0", border: "0" }}>
      <legend style={{ fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>Та</legend>
      <div style={{ display: "flex", gap: "8px" }}>
      {KINDS.map((k) => (
      <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)} style={kind === k.id ? kindOn : kindOff}>{k.label}</button>
      ))}
      </div>
      </fieldset>
      <div className="f2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
      <label style={labelStyle}>{org ? "Байгууллагын нэр" : "Овог, нэр"}<input name="name" type="text" required autoComplete={org ? "organization" : "name"} style={inputStyle} /></label>
      <label style={labelStyle}>{org ? "Регистрийн дугаар" : "Регистрийн дугаар (заавал биш)"}<input name="regno" type="text" required={org} style={inputStyle} /></label>
      <label style={labelStyle}>Утас<input name="phone" type="tel" required autoComplete="tel" style={inputStyle} /></label>
      <label style={labelStyle}>Имэйл<input name="email" type="email" required autoComplete="email" style={inputStyle} /></label>
      </div>
      <label style={labelStyle}>Сонирхож буй үйлчилгээ
      <select name="service" defaultValue={SERVICES[0]} style={{ ...inputStyle, background: "#ffffff" }}>
      {SERVICES.map((s) => (
      <option key={s}>{s}</option>
      ))}
      </select>
      </label>
      <label style={labelStyle}>Асуудал, зорилго<textarea name="message" rows={5} style={{ padding: "12px", border: "1px solid #d6dce6", borderRadius: "6px", font: "inherit", fontWeight: "400", resize: "vertical" }} /></label>
      <SlotPicker lang="mn" value={slotId} onChange={setSlotId} reloadKey={slotsKey} />
      {status === 'ok' && (
      <p role="status" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#e7f2ec", color: "#1f6b46", fontSize: "15px" }}>Баярлалаа! Хүсэлтийг хүлээн авлаа. Ажлын нэг өдөрт багтаан холбогдоно.{slotText('mn', booked)}</p>
      )}
      {status === 'invalid' && (
      <p role="alert" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#f8e9e9", color: "#a23b3b", fontSize: "15px" }}>Нэр, утас, имэйл{org ? ", регистрийн дугаар" : ""} талбаруудыг зөв бөглөнө үү.</p>
      )}
      {status === 'taken' && (
      <p role="alert" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#fdf3e2", color: "#7a5a22", fontSize: "15px" }}>Таны сонгосон цагийг өөр хүн дөнгөж сая авчихлаа. Өөр цаг сонгоод дахин илгээнэ үү.</p>
      )}
      {status === 'error' && (
      <p role="alert" style={{ margin: "0", padding: "12px 16px", borderRadius: "6px", background: "#f8e9e9", color: "#a23b3b", fontSize: "15px" }}>Илгээж чадсангүй. <a href="mailto:munkhzaya@toravaru.mn">munkhzaya@toravaru.mn</a> хаягаар эсвэл 9995 4236 дугаараар холбогдоно уу.</p>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
      <p style={{ margin: "0", fontSize: "13px", color: "#586477" }}>Таны мэдээллийг зөвхөн холбогдоход ашиглана.</p>
      <button type="submit" disabled={status === 'sending'} style={{ minHeight: "48px", padding: "0 28px", borderRadius: "6px", border: "0", background: "#173b6c", color: "#ffffff", font: "inherit", fontSize: "15px", fontWeight: "600", cursor: "pointer", opacity: status === 'sending' ? 0.6 : 1 }}>{status === 'sending' ? "Илгээж байна…" : "Илгээх"}</button>
      </div>
      </form>
      </div>
      </section>
    </>
  );
}
