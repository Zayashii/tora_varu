import Link from 'next/link';

// ----------------------------------------------------------------------

export default function EnHomeView() {
  return (
    <>
      {/* Hero */}
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 104px) 0 clamp(48px, 10vh, 112px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "72px", alignItems: "center" }}>
      <div>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(44px, min(5.6vw, 10vh), 80px)", lineHeight: "1.02", letterSpacing: "-0.025em", maxWidth: "11ch" }}>From strategy to systems</h1>
      <p style={{ margin: "24px 0 0", fontSize: "19px", color: "#586477", maxWidth: "50ch" }}>A consulting team for business strategy, management and digital transformation. We break strategy down into a business model and processes, then work with you all the way to digitalising and automating them.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
      <Link href="/en/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#173b6c", color: "#ffffff", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Book a meeting</Link>
      <Link href="/en/diagnostic" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", border: "1.5px solid #173b6c", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>System diagnostic</Link>
      </div>
      <dl style={{ display: "flex", flexWrap: "wrap", gap: "16px 40px", margin: "44px 0 0", paddingTop: "24px", borderTop: "1px solid #d6dce6", maxWidth: "520px" }}>
      <div style={{ display: "flex", flexDirection: "column-reverse" }}><dt style={{ fontSize: "14px", color: "#586477" }}>specialists</dt><dd style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.1", color: "#173b6c" }}>10</dd></div>
      <div style={{ display: "flex", flexDirection: "column-reverse" }}><dt style={{ fontSize: "14px", color: "#586477" }}>areas of expertise</dt><dd style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.1", color: "#173b6c" }}>6</dd></div>
      <div style={{ display: "flex", flexDirection: "column-reverse" }}><dt style={{ fontSize: "14px", color: "#586477" }}>years of experience</dt><dd style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.1", color: "#173b6c" }}>10+</dd></div>
      </dl>
      </div>
      <ol className="cascade" aria-label="Four layers from strategy to systems" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
      <li style={{ marginRight: "18%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#0d1b2a", color: "#ffffff" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #ffffff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>1</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Strategy</span><span style={{ fontSize: "14px", opacity: "0.78" }}>Goals, objectives, KPIs</span></span></li>
      <li style={{ marginLeft: "6%", marginRight: "12%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#173b6c", color: "#ffffff" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #ffffff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>2</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Business model</span><span style={{ fontSize: "14px", opacity: "0.78" }}>Value, revenue, partners</span></span></li>
      <li style={{ marginLeft: "12%", marginRight: "6%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#2d5b94", color: "#ffffff" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #ffffff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>3</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Business processes</span><span style={{ fontSize: "14px", opacity: "0.78" }}>Flows, roles, standards</span></span></li>
      <li style={{ marginLeft: "18%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#ffffff", color: "#0d1b2a", border: "1.5px solid #173b6c" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #a9803f", color: "#a9803f", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>4</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>System</span><span style={{ fontSize: "14px", color: "#586477" }}>Digitalisation, automation</span></span></li>
      </ol>
      </div>
      </section>

      {/* Clients */}
      <section style={{ padding: "36px 0", borderBottom: "1px solid #d6dce6", background: "#ffffff" }}>
      <div className="wrap stack-m" style={{ display: "flex", alignItems: "center", gap: "40px" }}>
      <p style={{ margin: "0", flex: "none", fontSize: "14px", fontWeight: "600", color: "#586477" }}>Worked with</p>
      <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "12px 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px", color: "#3a4659" }}>
      <li>Bichil Globus</li><li>APU JSC</li><li>Talkh Chikher JSC</li><li>GSP NBFI</li><li>Sono</li><li>Merchant Commerce</li>
      </ul>
      </div>
      </section>

      {/* Approach */}
      <section className="sec" style={{ padding: "112px 0" }}>
      <div className="wrap">
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end", marginBottom: "56px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Our method: four stages</h2>
      <p style={{ margin: "0", fontSize: "17.5px", color: "#586477", maxWidth: "52ch" }}>Each stage builds on the results of the previous one. We can start working together at any stage.</p>
      </div>
      <ol className="cols4" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", borderTop: "2px solid #0d1b2a" }}>
      <li style={{ padding: "32px 28px 8px 0" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>1</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Strategy</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>We assess the current situation and define goals, priorities and metrics.</p></li>
      <li style={{ padding: "32px 28px 8px", borderLeft: "1px solid #d6dce6" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>2</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Business model</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>We model who you serve, what value you deliver, through which channels, and how you earn revenue.</p></li>
      <li style={{ padding: "32px 28px 8px", borderLeft: "1px solid #d6dce6" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>3</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Business processes</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>We map processes, remove overlaps and gaps, and make responsibilities clear.</p></li>
      <li style={{ padding: "32px 0 8px 28px", borderLeft: "1px solid #d6dce6" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>4</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Digitalisation</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>We move processes into the right systems and automate them: requirements, selection, implementation.</p></li>
      </ol>
      <Link href="/en/approach" style={{ display: "inline-block", marginTop: "36px", fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>Explore our approach</Link>
      </div>
      </section>

      {/* Diagnostic */}
      <section className="sec" style={{ padding: "112px 0", background: "#0d1b2a", color: "#e9edf3" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "80px", alignItems: "center" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#d2ad6a" }}>System diagnostic</p>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12", color: "#ffffff", maxWidth: "18ch" }}>How well do your systems fit your business?</h2>
      <p style={{ margin: "24px 0 32px", fontSize: "17.5px", color: "rgba(233,237,243,0.74)", maxWidth: "50ch" }}>Most companies run many systems, yet few know clearly how well they fit the business, where they overlap and where gaps remain.</p>
      <Link href="/en/diagnostic" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#d2ad6a", color: "#0d1b2a", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>About the diagnostic</Link>
      </div>
      <ul style={{ margin: "0", padding: "0", listStyle: "none", fontSize: "16px" }}>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>01</span>Alignment with business processes</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>02</span>How much staff actually use them</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>03</span>Data quality and duplication</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>04</span>Integration between systems</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>05</span>Licence and maintenance costs</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>06</span>Contract and data-protection risks</li>
      </ul>
      </div>
      </section>

      {/* Services */}
      <section className="sec" style={{ padding: "112px 0" }}>
      <div className="wrap">
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end", marginBottom: "56px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Services</h2>
      <p style={{ margin: "0", fontSize: "17.5px", color: "#586477", maxWidth: "52ch" }}>For businesses of any size and sector, from strategic decisions to system implementation.</p>
      </div>
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "64px" }}>
      <div>
      <h3 style={{ margin: "0", paddingBottom: "12px", borderBottom: "2px solid #0d1b2a", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Strategy and management</h3>
      <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Strategy consulting</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Business model design</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Business process improvement</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Change management</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Productivity and KPIs</li>
      </ul>
      </div>
      <div>
      <h3 style={{ margin: "0", paddingBottom: "12px", borderBottom: "2px solid #0d1b2a", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Systems and technology</h3>
      <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Digital transformation and automation</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Systems analysis and requirements</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Assessment of current systems</li>
      </ul>
      <Link href="/en/services" style={{ display: "inline-block", marginTop: "28px", fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>See all services</Link>
      </div>
      </div>
      </div>
      </section>

      {/* Work */}
      <section className="sec" style={{ padding: "112px 0", background: "#eceff4" }}>
      <div className="wrap">
      <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "24px", marginBottom: "40px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Selected projects</h2>
      <Link href="/en/work" style={{ fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>See all projects</Link>
      </div>
      <div className="cols3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }}>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Non-bank finance</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Khurgan Zeel</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>A loan management system for small lenders: disbursement, repayment, collateral and reporting.</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Manufacturing and trade</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Ultimate ERP implementation</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Customised and implemented an ERP system for APU JSC subsidiaries and Talkh Chikher JSC.</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Sports</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Basketball analytics</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>A system that turns player, training and game data into the statistics coaches need.</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>System development</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Vivid Mongolia</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>We develop and operate the vividmongolia.com platform. [SHORT DESCRIPTION]</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>System development</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Carely Mongolia</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>We develop and operate the carelymongolia.com platform. [SHORT DESCRIPTION]</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>In-house product</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Task management system</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>A task management system for tracking assignments, owners and deadlines.</p></article>
      </div>
      </div>
      </section>

      {/* Pricing teaser */}
      <section className="sec" style={{ padding: "112px 0" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "center" }}>
      <div>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Transparent pricing: by the person-hour</h2>
      <p style={{ margin: "20px 0 24px", fontSize: "17.5px", color: "#586477", maxWidth: "46ch" }}>We report hours worked every month and invoice only for actual time.</p>
      <Link href="/en/pricing" style={{ fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>Pricing details</Link>
      </div>
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px" }}><p style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>Research and delivery</p><p style={{ margin: "14px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px", lineHeight: "1", color: "#173b6c" }}>80,000₮</p><p style={{ margin: "6px 0 0", fontSize: "14px", color: "#586477" }}>per hour</p></div>
      <div style={{ background: "#0d1b2a", borderRadius: "6px", padding: "28px", color: "#e9edf3" }}><p style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>Analysis and decision-making</p><p style={{ margin: "14px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px", lineHeight: "1", color: "#d2ad6a" }}>155,000₮</p><p style={{ margin: "6px 0 0", fontSize: "14px", color: "rgba(233,237,243,0.74)" }}>per hour</p></div>
      </div>
      </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 0 112px" }}>
      <div className="wrap">
      <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", padding: "48px", borderRadius: "6px", background: "#173b6c", color: "#ffffff" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.2", maxWidth: "22ch" }}>Let’s decide together where your business should start</h2>
      <Link href="/en/contact" style={{ flex: "none", display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#d2ad6a", color: "#0d1b2a", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Book a meeting</Link>
      </div>
      </div>
      </section>
    </>
  );
}
