import { Fragment } from 'react';
import Link from 'next/link';

const groupA = [
  { name: 'Business strategy', desc: 'We assess the current situation and develop goals, priorities and an implementation roadmap.', out: 'Strategic plan, roadmap', who: 'Strategic management, data analysis' },
  { name: 'Business model', desc: 'We define the value proposition, customer segments, and revenue and cost structure.', out: 'Business model canvas, financial model', who: 'Strategy, product and marketing' },
  { name: 'Business processes', desc: 'We map processes, remove overlaps and gaps, and make roles and responsibilities clear.', out: 'Process maps, procedures, RACI', who: 'Systems analyst, HR' },
  { name: 'HR, productivity and KPIs', desc: 'We design structure, job descriptions, person-hour productivity and performance indicators.', out: 'Structure, KPI framework', who: 'HR and productivity consultants' },
  { name: 'Change management', desc: 'We help staff adopt and embed new strategies, processes and systems through communication and training.', out: 'Change plan, training', who: 'HR, strategy' },
];

const groupB = [
  { name: 'System diagnostic', desc: 'We assess your current systems for business fit, data, integration and cost.', out: 'Assessment report, recommendations', who: 'Systems analyst, data analyst, legal' },
  { name: 'System requirements and architecture', desc: 'We translate business needs into system requirements and help you choose the architecture and vendor.', out: 'Requirements document, architecture, selection evaluation', who: 'Systems analyst, architecture, legal (contracts)' },
  { name: 'Digitalisation and implementation', desc: 'We lead the implementation and take care of master data, configuration, training and handover.', out: 'A working system, automation', who: 'Systems analyst, data analyst' },
];

// ----------------------------------------------------------------------

export default function EnServicesView() {
  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 96px) 0 clamp(40px, 7vh, 72px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Services</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Strategy, change, systems</h1>
      </div>
      <p style={{ margin: "0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Eight services in two groups. For each engagement we assemble a team of the right specialists and bill by the person-hour.</p>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0 40px" }}>
      <div className="wrap">
      <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "8px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>01</span><h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Strategy and change</h2></div>
      <p style={{ margin: "0 0 32px 40px", color: "#586477" }}>Defining the organisation’s direction, structure and processes</p>
      <div style={{ borderTop: "1px solid #0d1b2a" }}>
      {groupA.map((s, i) => (<Fragment key={i}>
      <article className="svc" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr)", gap: "40px", padding: "32px 0", borderBottom: "1px solid #d6dce6" }}>
      <h3 style={{ margin: "0", fontSize: "22px", fontWeight: "600" }}>{s.name}</h3>
      <p style={{ margin: "0", color: "#3a4659" }}>{s.desc}</p>
      <div><p style={{ margin: "0 0 4px", fontSize: "13px", fontWeight: "600", color: "#173b6c" }}>Deliverables</p><p style={{ margin: "0 0 12px", fontSize: "15px" }}>{s.out}</p><p style={{ margin: "0", fontSize: "13px", color: "#586477" }}>{s.who}</p></div>
      </article>
      </Fragment>))}
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "40px 0 96px" }}>
      <div className="wrap">
      <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "8px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>02</span><h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Systems and digitalisation</h2></div>
      <p style={{ margin: "0 0 32px 40px", color: "#586477" }}>Selecting, implementing and improving the right systems</p>
      <div style={{ borderTop: "1px solid #0d1b2a" }}>
      {groupB.map((s, i) => (<Fragment key={i}>
      <article className="svc" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr)", gap: "40px", padding: "32px 0", borderBottom: "1px solid #d6dce6" }}>
      <h3 style={{ margin: "0", fontSize: "22px", fontWeight: "600" }}>{s.name}</h3>
      <p style={{ margin: "0", color: "#3a4659" }}>{s.desc}</p>
      <div><p style={{ margin: "0 0 4px", fontSize: "13px", fontWeight: "600", color: "#173b6c" }}>Deliverables</p><p style={{ margin: "0 0 12px", fontSize: "15px" }}>{s.out}</p><p style={{ margin: "0", fontSize: "13px", color: "#586477" }}>{s.who}</p></div>
      </article>
      </Fragment>))}
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 32px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Which service is right for you</h2>
      <div className="cols3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px" }}>
      <Link href="/en/diagnostic" style={{ display: "block", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px", color: "#0d1b2a", textDecoration: "none" }}><p style={{ margin: "0 0 10px", fontSize: "15px", color: "#586477" }}>“We have lots of systems but don’t know if they fit”</p><strong style={{ fontSize: "18px", color: "#173b6c" }}>→ System diagnostic</strong></Link>
      <Link href="/en/contact" style={{ display: "block", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px", color: "#0d1b2a", textDecoration: "none" }}><p style={{ margin: "0 0 10px", fontSize: "15px", color: "#586477" }}>“We’re growing, but our direction and structure are unclear”</p><strong style={{ fontSize: "18px", color: "#173b6c" }}>→ Strategy, business model</strong></Link>
      <Link href="/en/contact" style={{ display: "block", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px", color: "#0d1b2a", textDecoration: "none" }}><p style={{ margin: "0 0 10px", fontSize: "15px", color: "#586477" }}>“We’re buying a new system and need to define requirements”</p><strong style={{ fontSize: "18px", color: "#173b6c" }}>→ System requirements, selection</strong></Link>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "24ch" }}>Let’s decide together which service to start with</h2>
      <Link href="/en/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Book a meeting</Link>
      </div>
      </section>
    </>
  );
}
