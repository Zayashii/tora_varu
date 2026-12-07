'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';

const ALL = [
  { sector: 'Санхүү', stage: 'Бизнес модель → цахимжуулалт', title: 'Хурган зээл', desc: 'Малчдад зориулсан зээлийн бүтээгдэхүүний бизнес модель, процесс, онлайн платформыг (khurganzeel.mn) боловсруулсан.', client: 'Дотоод бүтээгдэхүүн', role: 'Бизнес модель, процесс, системийн шаардлага' },
  { sector: 'Систем хөгжүүлэлт', stage: 'Хөгжүүлэлт, ажиллуулалт', title: 'Vivid Mongolia', desc: 'vividmongolia.com системийг хөгжүүлж, ажиллуулж байна. [ТОВЧ ТАЙЛБАР]', client: 'Vivid Mongolia', role: 'Систем хөгжүүлэлт, ажиллуулалт' },
  { sector: 'Систем хөгжүүлэлт', stage: 'Хөгжүүлэлт, ажиллуулалт', title: 'Carely Mongolia', desc: 'carelymongolia.com системийг хөгжүүлж, ажиллуулж байна. [ТОВЧ ТАЙЛБАР]', client: 'Carely Mongolia', role: 'Систем хөгжүүлэлт, ажиллуулалт' },
  { sector: 'Санхүү', stage: 'Процесс → систем', title: 'Зээлийн core систем', desc: 'ББСБ-уудын зээлийн бүтээгдэхүүн, олголт, эргэн төлөлтийн процессыг системд шилжүүлсэн.', client: 'Бичил Глобус, Жи Эс Пи ББСБ', role: 'Систем аналист, нэвтрүүлэлт' },
  { sector: 'Үйлдвэрлэл, худалдаа', stage: 'Процесс → систем', title: 'Ultimate ERP нэвтрүүлэлт', desc: 'Үйлдвэрлэл, худалдааны компаниудын санхүү, нөөц, борлуулалтын процессыг ERP-д нэвтрүүлсэн.', client: 'АПУ ХК-ийн охин компаниуд, Талх Чихэр ХК', role: 'Процессын зураглал, тохиргоо, сургалт' },
  { sector: 'Санхүү', stage: 'Стратеги → систем', title: 'Финтек шийдэл', desc: 'Финтек бүтээгдэхүүний процесс, системийн шаардлага, интеграцийг тодорхойлсон.', client: 'Соно', role: 'Бизнес шинжээч, систем аналист' },
  { sector: 'Спорт', stage: 'Дата → систем', title: 'Сагсан бөмбөгийн анализ', desc: 'Багийн удирдлагад зориулсан тоглолт, тоглогчийн гүйцэтгэлийн шинжилгээний системийг хөгжүүлж дууссан.', client: 'Сагсан бөмбөгийн баг', role: 'Дата шинжилгээ, системийн шинжилгээ' },
  { sector: 'Дотоод бүтээгдэхүүн', stage: 'Процесс → систем', title: 'Ажил удирдлагын систем', desc: 'Даалгавар, хариуцагч, хугацааг хянах ажил удирдлагын системийг хөгжүүлж дууссан.', client: 'Дотоод бүтээгдэхүүн', role: 'Процесс, системийн шинжилгээ' },
];

const SECTORS = ['Бүгд', 'Санхүү', 'Үйлдвэрлэл, худалдаа', 'Систем хөгжүүлэлт', 'Спорт', 'Дотоод бүтээгдэхүүн'];

// ----------------------------------------------------------------------

export default function WorkView() {
  const [sector, setSector] = useState('Бүгд');
  const chips = SECTORS.map((label) => ({
    label,
    on: label === sector,
    off: label !== sector,
    pick: () => setSector(label),
  }));
  const cases = sector === 'Бүгд' ? ALL : ALL.filter((c) => c.sector === sector);

  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 96px) 0 clamp(32px, 5vh, 56px)" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Төслүүд</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Хийж гүйцэтгэсэн ажил</h1>
      </div>
      <p style={{ margin: "0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Санхүү, үйлдвэрлэл, худалдаа, спортын салбарт стратеги, процесс, системийн төслүүд хэрэгжүүлсэн.</p>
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
      <dt style={{ color: "#586477" }}>Харилцагч</dt><dd style={{ margin: "0" }}>{c.client}</dd>
      <dt style={{ color: "#586477" }}>Үүрэг</dt><dd style={{ margin: "0" }}>{c.role}</dd>
      </dl>
      </article>
      </Fragment>))}
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>2016 оноос хойш</h2>
      <ol className="tl" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px" }}>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2016–2018</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>ERP нэвтрүүлэлт, процессын зураглал</p></li>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2019–2021</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>Зээлийн core систем, финтек</p></li>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2022–2024</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>Хурган зээл, спортын анализ</p></li>
      <li style={{ borderTop: "2px solid #a9803f", paddingTop: "16px" }}><strong style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "24px" }}>2025–</strong><p style={{ margin: "6px 0 0", color: "#586477", fontSize: "15px" }}>Стратеги, дижитал шилжилтийн зөвлөх үйлчилгээ</p></li>
      </ol>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "24ch" }}>Танай байгууллагад ч ийм үр дүн гаргая</h2>
      <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Уулзалт товлох</Link>
      </div>
      </section>
    </>
  );
}
