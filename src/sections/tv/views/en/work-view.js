'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';

const ALL = [
  { sector: 'Finance', stage: 'Business model → digitalisation', title: 'Khurgan Zeel', desc: 'Developed the business model, processes and online platform (khurganzeel.mn) for a lending product for herders.', client: 'In-house product', role: 'Business model, processes, system requirements' },
  { sector: 'System development', stage: 'Development and operations', title: 'Vivid Mongolia', desc: 'We develop and operate the vividmongolia.com platform. [SHORT DESCRIPTION]', client: 'Vivid Mongolia', role: 'System development and operations' },
  { sector: 'System development', stage: 'Development and operations', title: 'Carely Mongolia', desc: 'We develop and operate the carelymongolia.com platform. [SHORT DESCRIPTION]', client: 'Carely Mongolia', role: 'System development and operations' },
  { sector: 'Finance', stage: 'Process → system', title: 'Core lending system', desc: 'Moved non-bank lenders’ loan products, disbursement and repayment processes into a system.', client: 'Bichil Globus, GSP NBFI', role: 'Systems analysis, implementation' },
  { sector: 'Manufacturing and trade', stage: 'Process → system', title: 'Ultimate ERP implementation', desc: 'Implemented finance, inventory and sales processes in ERP for manufacturing and trading companies.', client: 'APU JSC subsidiaries, Talkh Chikher JSC', role: 'Process mapping, configuration, training' },
  { sector: 'Finance', stage: 'Strategy → system', title: 'Fintech solution', desc: 'Defined processes, system requirements and integrations for a fintech product.', client: 'Sono', role: 'Business analysis, systems analysis' },
  { sector: 'Sports', stage: 'Data → system', title: 'Basketball analytics', desc: 'Built a game and player performance analytics system for team management.', client: 'Basketball team', role: 'Data analysis, systems analysis' },
  { sector: 'In-house product', stage: 'Process → system', title: 'Task management system', desc: 'Built a task management system for tracking assignments, owners and deadlines.', client: 'In-house product', role: 'Process and systems analysis' },
];

const SECTORS = ['All', 'Finance', 'Manufacturing and trade', 'System development', 'Sports', 'In-house product'];

// ----------------------------------------------------------------------

export default function EnWorkView() {
  const [sector, setSector] = useState('All');
  const chips = SECTORS.map((label) => ({
    label,
    on: label === sector,
    off: label !== sector,
    pick: () => setSector(label),
  }));
  const cases = sector === 'All' ? ALL : ALL.filter((c) => c.sector === sector);

  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 96px) 0 clamp(32px, 5vh, 56px)" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Projects</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Work we have delivered</h1>
      </div>
      <p style={{ margin: "0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Strategy, process and systems projects delivered in finance, manufacturing, trade and sports.</p>
      </div>
      <div className="wrap" style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "40px" }}>
      {chips.map((ch, i) => (<Fragment key={i}>
      {ch.on && (<><button type="button" onClick={ch.pick} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "6px", border: "1px solid #0d1b2a", background: "#0d1b2a", color: "#ffffff", font: "inherit", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>{ch.label}</button></>)}
      {ch.off && (<><button type="button" onClick={ch.pick} style={{ minHeight: "44px", padding: "0 16px", borderRadius: "6px", border: "1px solid #d6dce6", background: "#ffffff", color: "#0d1b2a", font: "inherit", fontSize: "14px", cursor: "pointer" }}>{ch.label}</button></>)}
      </Fragment>))}
      </div>
      </section>

      <section className="sec" style={{ padding: "0 0 96px" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}>
      {cases.map((c, i) => (<Fragment key={i}>
      <article style={{ display: "flex", flexDirection: "column", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", marginBottom: "20px" }}><span style={{ fontSize: "13px", fontWeight: "600", color: "#8a6730" }}>{c.sector}</span><span style={{ fontSize: "13px", color: "#586477" }}>{c.stage}</span></div>
      <h2 style={{ margin: "0 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "28px" }}>{c.title}</h2>
      <p style={{ margin: "0 0 20px", color: "#3a4659" }}>{c.desc}</p>
      <dl style={{ margin: "0", paddingTop: "16px", borderTop: "1px solid #eceff4", display: "grid", gridTemplateColumns: "110px 1fr", gap: "6px 16px", fontSize: "14.5px" }}>
      <dt style={{ color: "#586477" }}>Client</dt><dd style={{ margin: "0" }}>{c.client}</dd>
      <dt style={{ color: "#586477" }}>Role</dt><dd style={{ margin: "0" }}>{c.role}</dd>
      </dl>
      </article>
      </Fragment>))}
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Since 2016</h2>
      <ol className="tl" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px" }}>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2016–2018</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>ERP implementation, process mapping</p></li>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2019–2021</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>Core lending systems, fintech</p></li>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2022–2024</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>Khurgan Zeel, sports analytics</p></li>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2025–</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>Strategy and digital transformation consulting</p></li>
      </ol>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "24ch" }}>Let’s deliver results like these for your organisation</h2>
      <Link href="/en/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Book a meeting</Link>
      </div>
      </section>
    </>
  );
}
