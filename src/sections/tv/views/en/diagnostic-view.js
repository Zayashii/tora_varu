import Link from 'next/link';

// ----------------------------------------------------------------------

export default function EnDiagnosticView() {
  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 104px) 0 clamp(48px, 10vh, 96px)", background: "#0d1b2a", color: "#e9edf3" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)", gap: "64px", alignItems: "center" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#d2ad6a" }}>System diagnostic · starter service</p>
      <h1 className="h1" style={{ margin: "0 0 24px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#ffffff" }}>How well do your systems fit your business?</h1>
      <p style={{ margin: "0 0 32px", fontSize: "18px", color: "rgba(233,237,243,0.76)", maxWidth: "52ch" }}>Using many systems but unsure whether they fit your business? We independently assess your current systems and give clear recommendations on what to keep, improve or replace.</p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
      <Link href="/en/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#d2ad6a", color: "#0d1b2a", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Order a diagnostic</Link>
      <Link href="/en/pricing" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", border: "1px solid rgba(233,237,243,0.35)", color: "#ffffff", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Estimate the cost</Link>
      </div>
      </div>
      <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "rgba(233,237,243,0.16)", border: "1px solid rgba(233,237,243,0.16)", borderRadius: "6px", overflow: "hidden" }}>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Duration</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "18px", lineHeight: "1.3", color: "#ffffff" }}>Set after the first meeting</dd></div>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Fee</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", color: "#ffffff" }}>By person-hour</dd></div>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Team</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", color: "#ffffff" }}>2–4 consultants</dd></div>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Outcome</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", color: "#ffffff" }}>Report and recommendations</dd></div>
      </dl>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 12px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Who it is for</h2>
      <p style={{ margin: "0 0 40px", color: "#586477", maxWidth: "60ch" }}>If any of the situations below sound familiar, a diagnostic is the best place to start.</p>
      <ul className="cols5" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "16px" }}>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>You run several systems with overlapping functions</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>You fill system gaps with Excel</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>Producing reports takes days</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>Licence and maintenance costs are high</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>You are planning to move to a new system</li>
      </ul>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>What we assess</h2>
      <div className="cols3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "32px 40px" }}>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Business fit</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Whether your systems support your processes and strategy, or your processes have been bent to fit the systems.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Overlaps and gaps</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Systems doing the same job, manual workarounds, and processes with no system at all.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Data and reporting</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Master data, data quality, and the ability to report from a single source of truth.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Integration</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>How your systems connect and exchange data.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Adoption and skills</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Whether staff use the systems to their full extent, and what training is needed.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Cost and contracts</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Licence and maintenance costs, vendor contract terms and risks.</p></div>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Process</h2>
      <ol className="cols5" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "0", border: "1px solid #d6dce6", borderRadius: "6px", overflow: "hidden", background: "#ffffff" }}>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>01</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Introductory meeting</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>We agree on goals, issues and scope.</p></li>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>02</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>System inventory</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>We list every system, user group and integration.</p></li>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>03</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Interviews and observation</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>We talk to users and observe how work gets done.</p></li>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>04</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Assessment</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>We rate each system across six dimensions.</p></li>
      <li style={{ padding: "24px" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>05</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Report and recommendations</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>We present to management and propose next steps.</p></li>
      </ol>
      </div>
      </section>

      <section className="sec" style={{ padding: "0 0 96px" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 2fr)", gap: "48px", alignItems: "start" }}>
      <div>
      <h2 style={{ margin: "0 0 12px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>What the report looks like</h2>
      <p style={{ margin: "0", color: "#586477" }}>Each system gets a fit rating and a concrete recommendation. The table below shows the structure only; it is not real client data.</p>
      </div>
      <div className="tblwrap" style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", borderBottom: "1px solid #d6dce6" }}><strong style={{ fontSize: "14px" }}>System assessment</strong><span style={{ fontSize: "12px", fontWeight: "600", color: "#8a6730", background: "#f6efe2", padding: "2px 10px", borderRadius: "6px" }}>Example</span></div>
      <table className="tbl">
      <thead><tr><th>System</th><th>Area</th><th>Fit</th><th>Recommendation</th></tr></thead>
      <tbody>
      <tr><td>ERP</td><td>Finance, inventory</td><td><span style={{ color: "#1f6b46", fontWeight: "600" }}>Good</span></td><td>Keep; add a reporting module</td></tr>
      <tr><td>CRM</td><td>Sales</td><td><span style={{ color: "#8a6730", fontWeight: "600" }}>Fair</span></td><td>Redesign the process and reconfigure</td></tr>
      <tr><td>Excel spreadsheets</td><td>Planning</td><td><span style={{ color: "#a23b3b", fontWeight: "600" }}>Poor</span></td><td>Move to the ERP planning module</td></tr>
      <tr><td>Payroll system</td><td>Human resources</td><td><span style={{ color: "#8a6730", fontWeight: "600" }}>Fair</span></td><td>Integrate with the ERP</td></tr>
      </tbody>
      </table>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "22ch" }}>See all your systems in one place and make the right call</h2>
      <Link href="/en/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Order a diagnostic</Link>
      </div>
      </section>
    </>
  );
}
