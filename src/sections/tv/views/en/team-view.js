import { Fragment } from 'react';
import Link from 'next/link';
import TeamVideo from '../../team-video';

const areas = [
  { n: '01', name: 'Strategic management', desc: 'Strategic planning, business models, objective frameworks.' },
  { n: '02', name: 'HR, productivity and KPIs', desc: 'Structure, roles, person-hour productivity, performance appraisal.' },
  { n: '03', name: 'Data analysis', desc: 'System data analysis, master data, reporting.' },
  { n: '04', name: 'Product and marketing', desc: 'Product development, marketing strategy.' },
  { n: '05', name: 'Systems analysis and architecture', desc: 'Requirements, processes, system architecture, integration.' },
  { n: '06', name: 'Business law and contracts', desc: 'Vendor contracts, licensing, business legal advice.' },
];

// ----------------------------------------------------------------------

export default function EnTeamView() {
  return (
    <>
      <section className="sec tm-hero" style={{ padding: "clamp(32px, 6vh, 64px) 0 clamp(48px, 8vh, 88px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)", gap: "48px", alignItems: "center" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Team</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(34px, min(3.8vw, 7vh), 54px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>The right specialist for every job</h1>
      <p style={{ margin: "20px 0 0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Two core members lead each project and build a team from eight consultants across six areas of expertise, matched to the work.</p>
      </div>
      {/* Видео: Bloomberg TV Mongolia */}
      <TeamVideo lang="en" embedded />
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 32px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Core team</h2>
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}>
      <article className="tm-card" style={{ display: "flex", gap: "28px", alignItems: "flex-start", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px" }}>
      <img src="/team/munkhzaya.jpg" alt="B. Munkhzaya" width="144" height="180" loading="lazy" decoding="async" style={{ flex: "none", display: "block", width: "144px", height: "180px", borderRadius: "6px", objectFit: "cover", background: "#eceff4" }} />
      <div><h3 style={{ margin: "0", fontSize: "22px" }}>B. Munkhzaya</h3><p style={{ margin: "2px 0 12px", fontWeight: "600", color: "#8a6730", fontSize: "15px" }}>Chief Executive Officer · project manager</p><p style={{ margin: "0 0 12px", color: "#586477", fontSize: "15px" }}>Responsible for project scope, schedule and client relations.</p><p style={{ margin: "0", fontSize: "14px" }}>9995 4236 · munkhzaya@toravaru.mn</p></div>
      </article>
      <article className="tm-card" style={{ display: "flex", gap: "28px", alignItems: "flex-start", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px" }}>
      <img src="/team/baldandorj.jpg" alt="V. Baldandorj" width="144" height="180" loading="lazy" decoding="async" style={{ flex: "none", display: "block", width: "144px", height: "180px", borderRadius: "6px", objectFit: "cover", background: "#eceff4" }} />
      <div><h3 style={{ margin: "0", fontSize: "22px" }}>V. Baldandorj</h3><p style={{ margin: "2px 0 12px", fontWeight: "600", color: "#8a6730", fontSize: "15px" }}>Founder · senior consultant, business analyst</p><p style={{ margin: "0 0 12px", color: "#586477", fontSize: "15px" }}>Has led ERP, lending system and process projects since 2016.</p><p style={{ margin: "0", fontSize: "14px" }}>8003 7040 · baldandorj.v@gmail.com</p></div>
      </article>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#0d1b2a", color: "#e9edf3" }}>
      <div className="wrap">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "24px", flexWrap: "wrap", marginBottom: "40px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px", color: "#ffffff" }}>Six areas of consulting expertise</h2>
      <p style={{ margin: "0", color: "rgba(233,237,243,0.72)" }}>8 consultants · working by the person-hour</p>
      </div>
      <div className="cols3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "1px", background: "rgba(233,237,243,0.16)", border: "1px solid rgba(233,237,243,0.16)", borderRadius: "6px", overflow: "hidden" }}>
      {areas.map((a, i) => (<Fragment key={i}>
      <div style={{ background: "#0d1b2a", padding: "28px" }}>
      <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "22px", color: "#d2ad6a" }}>{a.n}</span>
      <h3 style={{ margin: "10px 0 8px", fontSize: "19px", color: "#ffffff" }}>{a.name}</h3>
      <p style={{ margin: "0", fontSize: "15px", color: "rgba(233,237,243,0.72)" }}>{a.desc}</p>
      </div>
      </Fragment>))}
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 2fr)", gap: "48px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>How we build the team</h2>
      <ol className="cols3" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }}>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>Needs-based</h3><p style={{ margin: "0", color: "#586477", fontSize: "15px" }}>Only consultants in the areas the scope requires are involved.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>One point of contact</h3><p style={{ margin: "0", color: "#586477", fontSize: "15px" }}>Each project has one senior consultant who deals with you directly.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>Transparent hours</h3><p style={{ margin: "0", color: "#586477", fontSize: "15px" }}>We report each consultant’s hours by rate.</p></li>
      </ol>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "24ch" }}>Let’s talk about the team your work needs</h2>
      <Link href="/en/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Book a meeting</Link>
      </div>
      </section>
    </>
  );
}
