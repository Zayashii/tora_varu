'use client';

import { useState } from 'react';

const fmt = (n) => `${n.toLocaleString('en-US')}₮`;

// ----------------------------------------------------------------------

export default function PricingView() {
  const [hR, setHR] = useState(40);
  const [hD, setHD] = useState(10);
  const setR = (e) => setHR(Math.max(0, Number(e.target.value) || 0));
  const setD = (e) => setHD(Math.max(0, Number(e.target.value) || 0));
  const sumR = fmt(hR * 80000);
  const sumD = fmt(hD * 155000);
  const total = fmt(hR * 80000 + hD * 155000);

  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 96px) 0 clamp(40px, 6vh, 64px)" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Үнэ</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Хүн цагаар, хоёр түвшинтэй</h1>
      </div>
      <p style={{ margin: "0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Та зөвхөн зарцуулсан цагийнхаа төлбөрийг төлнө. Ажлын төрлөөс хамаарч хоёр түвшний үнэлгээ хэрэглэнэ.</p>
      </div>
      </section>

      <section className="sec" style={{ padding: "0 0 96px" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}>
      <article style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "40px" }}>
      <p style={{ margin: "0 0 8px", fontSize: "15px", fontWeight: "600", color: "#173b6c" }}>Судалгаа, гүйцэтгэлийн ажил</p>
      <p style={{ margin: "0 0 24px" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "56px", letterSpacing: "-0.02em" }}>80,000₮</span><span style={{ color: "#586477" }}> / хүн цаг</span></p>
      <ul style={{ margin: "0", paddingLeft: "18px", color: "#3a4659" }}><li>Мэдээлэл цуглуулах, ярилцлага, ажиглалт</li><li>Процесс, системийн зураглал</li><li>Өгөгдлийн шинжилгээ, баримт бичиг</li><li>Тохиргоо, сургалт, нэвтрүүлэлтийн ажил</li></ul>
      </article>
      <article style={{ background: "#0d1b2a", color: "#e9edf3", borderRadius: "6px", padding: "40px" }}>
      <p style={{ margin: "0 0 8px", fontSize: "15px", fontWeight: "600", color: "#d2ad6a" }}>Дүгнэлт, шийдвэр гаргалт</p>
      <p style={{ margin: "0 0 24px" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "56px", letterSpacing: "-0.02em", color: "#ffffff" }}>155,000₮</span><span style={{ color: "rgba(233,237,243,0.72)" }}> / хүн цаг</span></p>
      <ul style={{ margin: "0", paddingLeft: "18px", color: "rgba(233,237,243,0.82)" }}><li>Стратеги, архитектурын шийдвэр</li><li>Үнэлгээний дүгнэлт, зөвлөмж</li><li>Удирдлагын уулзалт, танилцуулга</li><li>Ахлах зөвлөхийн хяналт, баталгаажуулалт</li></ul>
      </article>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.4fr)", gap: "56px", alignItems: "start" }}>
      <div>
      <h2 style={{ margin: "0 0 12px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "38px" }}>Төсвөө урьдчилан тооцоолох</h2>
      <p style={{ margin: "0 0 32px", color: "#586477" }}>Цагийн тоог өөрчлөөд ойролцоо төсвийг харна уу. Эцсийн дүнг ажлын хүрээг тохирсны дараа гэрээнд тусгана.</p>
      <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gap: "16px" }}>
      <li style={{ display: "flex", gap: "14px" }}><strong style={{ color: "#8a6730" }}>1</strong><span>Ажлын хүрээ, түвшин тус бүрийн цагийг тохирно</span></li>
      <li style={{ display: "flex", gap: "14px" }}><strong style={{ color: "#8a6730" }}>2</strong><span>Сар бүр зарцуулсан цагийн тайлан гаргана</span></li>
      <li style={{ display: "flex", gap: "14px" }}><strong style={{ color: "#8a6730" }}>3</strong><span>Бодит цагаар нэхэмжилнэ</span></li>
      </ol>
      </div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "32px" }}>
      <div className="calc-row" style={{ fontSize: "13px", color: "#586477", fontWeight: "600", paddingTop: "0" }}><span>Ажлын төрөл</span><span>Цаг</span><span style={{ textAlign: "right" }}>Дүн</span></div>
      <div className="calc-row"><span>Судалгаа, гүйцэтгэл · 80,000₮</span><label><span style={{ position: "absolute", left: "-9999px" }}>Судалгааны цаг</span><input type="number" min="0" value={hR} onChange={setR} style={{ width: "100%", boxSizing: "border-box", minHeight: "40px", padding: "0 10px", border: "1px solid #d6dce6", borderRadius: "6px", font: "inherit" }} /></label><span style={{ textAlign: "right" }}>{sumR}</span></div>
      <div className="calc-row"><span>Дүгнэлт, шийдвэр · 155,000₮</span><label><span style={{ position: "absolute", left: "-9999px" }}>Дүгнэлтийн цаг</span><input type="number" min="0" value={hD} onChange={setD} style={{ width: "100%", boxSizing: "border-box", minHeight: "40px", padding: "0 10px", border: "1px solid #d6dce6", borderRadius: "6px", font: "inherit" }} /></label><span style={{ textAlign: "right" }}>{sumD}</span></div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: "20px" }}><strong>Нийт (ойролцоо)</strong><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", color: "#173b6c" }}>{total}</span></div>
      <p style={{ margin: "8px 0 0", fontSize: "13px", color: "#586477" }}>Үнэ НӨАТ орсон.</p>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 2fr)", gap: "48px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Түгээмэл асуулт</h2>
      <div style={{ borderTop: "1px solid #0d1b2a" }}>
      <details open style={{ padding: "20px 0", borderBottom: "1px solid #d6dce6" }}><summary style={{ fontWeight: "600", fontSize: "17px", cursor: "pointer" }}>Аль түвшнээр тооцохыг хэн шийдэх вэ?</summary><p style={{ margin: "10px 0 0", color: "#586477" }}>Ажлын хүрээг тохирохдоо ажил бүрийн түвшинг хамтдаа тодорхойлж, гэрээнд тусгана.</p></details>
      <details style={{ padding: "20px 0", borderBottom: "1px solid #d6dce6" }}><summary style={{ fontWeight: "600", fontSize: "17px", cursor: "pointer" }}>Цагийг хэрхэн хянах вэ?</summary><p style={{ margin: "10px 0 0", color: "#586477" }}>Сар бүр зөвлөх, ажил, түвшингээр задалсан цагийн тайлан ирүүлнэ.</p></details>
      <details style={{ padding: "20px 0", borderBottom: "1px solid #d6dce6" }}><summary style={{ fontWeight: "600", fontSize: "17px", cursor: "pointer" }}>Танилцах уулзалт төлбөртэй юу?</summary><p style={{ margin: "10px 0 0", color: "#586477" }}>Үгүй. Танилцах уулзалт төлбөргүй.</p></details>
      </div>
      </div>
      </section>
    </>
  );
}
