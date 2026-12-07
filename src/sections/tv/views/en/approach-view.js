import Link from 'next/link';

// ----------------------------------------------------------------------

export default function EnApproachView() {
  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 96px) 0 clamp(40px, 7vh, 72px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Approach</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Four stages from strategy to systems</h1>
      </div>
      <p style={{ margin: "0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Each stage builds on the results of the one before and lays the foundation for the next. Depending on where your organisation stands, you can start at any stage.</p>
      </div>
      </section>

      <section className="sec" style={{ padding: "40px 0 96px" }}>
      <div className="wrap">
      <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>1</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Strategy</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>We assess where the business stands today and define its goals, priorities and the metrics to track them.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>What we do</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>Interviews with leadership and key staff</li><li>Market and competitor analysis</li><li>Objectives and KPI framework</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Deliverables</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>Strategic plan</li><li>Objectives and KPIs</li><li>Implementation roadmap</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Specialists involved: strategic management, data analysis</p></div>
      </li>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>2</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Business model</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>We design the business model that delivers the strategy: who you serve, what value you offer, through which channels, and how you earn revenue.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>What we do</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>Value proposition and customer segments</li><li>Revenue and cost structure model</li><li>Organisational structure and partnerships</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Deliverables</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>Business model canvas</li><li>Revenue and cost structure</li><li>Organisational structure</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Specialists involved: strategy, product and marketing, business law</p></div>
      </li>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>3</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Business processes</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>We map the processes that support the business model, remove overlaps and gaps, and make roles and responsibilities clear.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>What we do</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>Mapping of all daily, monthly and annual processes</li><li>Person-hours and productivity for every role</li><li>Linking procedures and standards to KPIs</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Deliverables</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>Process maps</li><li>Responsibility matrix</li><li>Procedures and standards</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Specialists involved: HR and KPIs, systems analysis</p></div>
      </li>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>4</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Digitalisation</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>We move processes into the right systems and automate them: defining requirements, selecting systems and implementing them.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>What we do</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>System requirements and architecture</li><li>Vendor and system selection</li><li>Implementation, training and master data</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Deliverables</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>System requirements</li><li>System selection and implementation</li><li>Automation</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Specialists involved: systems analysis and architecture, data analysis, law</p></div>
      </li>
      </ol>

      <aside className="cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 2fr)", gap: "32px", alignItems: "center", marginTop: "48px", padding: "32px", background: "#0d1b2a", color: "#e9edf3", borderRadius: "6px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "26px", color: "#ffffff" }}>Change management at every stage</h2>
      <p style={{ margin: "0", fontSize: "16px", color: "rgba(233,237,243,0.78)" }}>New strategies, processes and systems only pay off once people adopt and use them. That is why we plan staff involvement, training and communication from the start and carry them through every stage.</p>
      </aside>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>How we work together</h2>
      <ol className="cols4" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px" }}>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Step 1</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Introductory meeting</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>We listen to your challenges and expected outcomes, and agree which stage to start from.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Step 2</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Scope and person-hours</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>We estimate the hours for each type of work and set them out in the contract.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Step 3</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Delivery and reporting</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>The right specialists do the work, and we report hours every month.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Step 4</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Handover</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>We hand over the results and documentation and help embed them.</p></li>
      </ol>
      <Link href="/en/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", marginTop: "48px", padding: "0 24px", borderRadius: "6px", background: "#173b6c", color: "#ffffff", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Book an introductory meeting</Link>
      </div>
      </section>
    </>
  );
}
