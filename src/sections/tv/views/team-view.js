import { Fragment } from 'react';
import Link from 'next/link';
import TeamVideo from '../team-video';

const areas = [
  { n: '01', name: 'Стратеги менежмент', desc: 'Стратеги төлөвлөлт, бизнес модель, зорилтын тогтолцоо.' },
  { n: '02', name: 'Хүний нөөц, бүтээмж, KPI', desc: 'Бүтэц, ажлын байр, хүн цагийн бүтээмж, гүйцэтгэлийн үнэлгээ.' },
  { n: '03', name: 'Дата шинжилгээ', desc: 'Системийн өгөгдлийн шинжилгээ, мастер дата, тайлан.' },
  { n: '04', name: 'Бүтээгдэхүүн, маркетинг', desc: 'Бүтээгдэхүүн хөгжүүлэлт, маркетингийн стратеги.' },
  { n: '05', name: 'Системийн шинжилгээ, архитектур', desc: 'Шаардлага, процесс, системийн архитектур, интеграци.' },
  { n: '06', name: 'Бизнесийн эрх зүй, гэрээ', desc: 'Нийлүүлэгчийн гэрээ, лиценз, бизнесийн эрх зүйн зөвлөгөө.' },
];

// ----------------------------------------------------------------------

export default function TeamView() {
  return (
    <>
      <section className="sec tm-hero" style={{ padding: "clamp(32px, 6vh, 64px) 0 clamp(48px, 8vh, 88px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)", gap: "48px", alignItems: "center" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Баг</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(34px, min(3.8vw, 7vh), 54px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Ажил бүрд тохирох мэргэжилтэн</h1>
      <p style={{ margin: "20px 0 0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Хоёр үндсэн гишүүн төслийг удирдаж, зургаан чиглэлийн найман зөвлөхөөс ажлын шаардлагад нийцсэн баг бүрдүүлнэ.</p>
      </div>
      {/* Видео: Bloomberg TV Mongolia */}
      <TeamVideo lang="mn" embedded />
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 32px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Үндсэн баг</h2>
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}>
      <article className="tm-card" style={{ display: "flex", gap: "28px", alignItems: "flex-start", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px" }}>
      <img src="/team/munkhzaya.jpg" alt="Б.Мөнхзаяа" width="144" height="180" loading="lazy" decoding="async" style={{ flex: "none", display: "block", width: "144px", height: "180px", borderRadius: "6px", objectFit: "cover", background: "#eceff4" }} />
      <div><h3 style={{ margin: "0", fontSize: "22px" }}>Б.Мөнхзаяа</h3><p style={{ margin: "2px 0 12px", fontWeight: "600", color: "#8a6730", fontSize: "15px" }}>Гүйцэтгэх захирал · төслийн менежер</p><p style={{ margin: "0 0 12px", color: "#586477", fontSize: "15px" }}>Төслийн хүрээ, хуваарь, харилцагчтай харилцааг хариуцна.</p><p style={{ margin: "0", fontSize: "14px" }}>9995 4236 · munkhzaya@toravaru.mn</p></div>
      </article>
      <article className="tm-card" style={{ display: "flex", gap: "28px", alignItems: "flex-start", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px" }}>
      <img src="/team/baldandorj.jpg" alt="В.Балдандорж" width="144" height="180" loading="lazy" decoding="async" style={{ flex: "none", display: "block", width: "144px", height: "180px", borderRadius: "6px", objectFit: "cover", background: "#eceff4" }} />
      <div><h3 style={{ margin: "0", fontSize: "22px" }}>В.Балдандорж</h3><p style={{ margin: "2px 0 12px", fontWeight: "600", color: "#8a6730", fontSize: "15px" }}>Үүсгэн байгуулагч · ахлах зөвлөх, бизнес шинжээч</p><p style={{ margin: "0 0 12px", color: "#586477", fontSize: "15px" }}>2016 оноос ERP, зээлийн систем, процессын төслүүдийг удирдсан.</p><p style={{ margin: "0", fontSize: "14px" }}>8003 7040 · baldandorj.v@gmail.com</p></div>
      </article>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#0d1b2a", color: "#e9edf3" }}>
      <div className="wrap">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "24px", flexWrap: "wrap", marginBottom: "40px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px", color: "#ffffff" }}>Зөвлөхүүдийн зургаан чиглэл</h2>
      <p style={{ margin: "0", color: "rgba(233,237,243,0.72)" }}>8 зөвлөх · хүн цагаар ажилладаг</p>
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
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Баг хэрхэн бүрдэх вэ</h2>
      <ol className="cols3" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }}>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>Хэрэгцээнд тулгуурлана</h3><p style={{ margin: "0", color: "#586477", fontSize: "15px" }}>Ажлын хүрээнд шаардлагатай чиглэлийн зөвлөхүүдийг л оролцуулна.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>Нэг хариуцагч</h3><p style={{ margin: "0", color: "#586477", fontSize: "15px" }}>Төсөл бүрд нэг ахлах зөвлөх хариуцаж, тантай шууд харилцана.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>Ил тод цаг</h3><p style={{ margin: "0", color: "#586477", fontSize: "15px" }}>Зөвлөх бүрийн зарцуулсан цагийг түвшингээр нь тайлагнана.</p></li>
      </ol>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "24ch" }}>Танай ажилд ямар баг хэрэгтэйг ярилцъя</h2>
      <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Уулзалт товлох</Link>
      </div>
      </section>
    </>
  );
}
