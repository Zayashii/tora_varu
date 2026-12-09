import { Fragment } from 'react';
import Link from 'next/link';

const groupA = [
  { name: 'Бизнесийн стратеги', desc: 'Өнөөгийн байдлыг үнэлж, зорилго, тэргүүлэх чиглэл, хэрэгжүүлэх замын зургийг боловсруулна.', out: 'Стратегийн төлөвлөгөө, замын зураг', who: 'Стратеги менежмент, дата шинжилгээ' },
  { name: 'Бизнес модель', desc: 'Үнэ цэнийн санал, харилцагчийн сегмент, орлого ба зардлын бүтцийг тодорхойлно.', out: 'Бизнес моделийн канвас, санхүүгийн загвар', who: 'Стратеги, бүтээгдэхүүн ба маркетинг' },
  { name: 'Бизнес процесс', desc: 'Процессуудыг зураглаж, давхардал, цоорхойг арилгаж, үүрэг хариуцлагыг тодорхой болгоно.', out: 'Процессын зураглал, журам, RACI', who: 'Систем аналист, хүний нөөц' },
  { name: 'Хүний нөөц, бүтээмж, KPI', desc: 'Бүтэц, ажлын байрны тодорхойлолт, хүн цагийн бүтээмж, гүйцэтгэлийн үзүүлэлтийг боловсруулна.', out: 'Бүтэц, KPI-ийн тогтолцоо', who: 'Хүний нөөц, бүтээмжийн зөвлөх' },
  { name: 'Өөрчлөлтийн менежмент', desc: 'Шинэ стратеги, процесс, системийг ажилтнууд хүлээн авч хэвшүүлэхэд харилцаа, сургалтаар дэмжинэ.', out: 'Өөрчлөлтийн төлөвлөгөө, сургалт', who: 'Хүний нөөц, стратеги' },
];

const groupB = [
  { name: 'Системийн оношилгоо', desc: 'Одоо ашиглаж буй системүүдийг бизнесийн тохирц, өгөгдөл, интеграци, зардлаар үнэлнэ.', out: 'Үнэлгээний тайлан, зөвлөмж', who: 'Систем аналист, дата шинжээч, эрх зүй' },
  { name: 'Системийн шаардлага, архитектур', desc: 'Бизнесийн шаардлагыг системийн шаардлага болгон буулгаж, архитектур, нийлүүлэгч сонгоход тусална.', out: 'Шаардлагын баримт, архитектур, сонголтын үнэлгээ', who: 'Систем аналист, архитектур, эрх зүй (гэрээ)' },
  { name: 'Цахимжуулалт, нэвтрүүлэлт', desc: 'Нэвтрүүлэлтийг удирдаж, мастер дата, тохиргоо, сургалт, хүлээлгэн өгөхийг хариуцна.', out: 'Ажиллаж буй систем, автоматжуулалт', who: 'Систем аналист, дата шинжээч' },
];

// ----------------------------------------------------------------------

export default function ServicesView() {
  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 96px) 0 clamp(40px, 7vh, 72px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Үйлчилгээ</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Стратеги, өөрчлөлт, систем</h1>
      </div>
      <p style={{ margin: "0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Найман үйлчилгээг хоёр бүлэгт хуваасан. Ажил бүрд тохирох мэргэжилтнүүдээс баг бүрдүүлж, хүн цагаар тооцно.</p>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0 40px" }}>
      <div className="wrap">
      <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "8px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>01</span><h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Стратеги ба өөрчлөлт</h2></div>
      <p style={{ margin: "0 0 32px 40px", color: "#586477" }}>Байгууллагын чиглэл, бүтэц, процессыг тодорхойлох</p>
      <div style={{ borderTop: "1px solid #0d1b2a" }}>
      {groupA.map((s, i) => (<Fragment key={i}>
      <article className="svc" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr)", gap: "40px", padding: "32px 0", borderBottom: "1px solid #d6dce6" }}>
      <h3 style={{ margin: "0", fontSize: "22px", fontWeight: "600" }}>{s.name}</h3>
      <p style={{ margin: "0", color: "#3a4659" }}>{s.desc}</p>
      <div><p style={{ margin: "0 0 4px", fontSize: "13px", fontWeight: "600", color: "#173b6c" }}>Гарах үр дүн</p><p style={{ margin: "0 0 12px", fontSize: "15px" }}>{s.out}</p><p style={{ margin: "0", fontSize: "13px", color: "#586477" }}>{s.who}</p></div>
      </article>
      </Fragment>))}
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "40px 0 96px" }}>
      <div className="wrap">
      <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "8px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>02</span><h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Систем ба цахимжуулалт</h2></div>
      <p style={{ margin: "0 0 32px 40px", color: "#586477" }}>Тохирох системийг сонгож, нэвтрүүлж, сайжруулах</p>
      <div style={{ borderTop: "1px solid #0d1b2a" }}>
      {groupB.map((s, i) => (<Fragment key={i}>
      <article className="svc" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr)", gap: "40px", padding: "32px 0", borderBottom: "1px solid #d6dce6" }}>
      <h3 style={{ margin: "0", fontSize: "22px", fontWeight: "600" }}>{s.name}</h3>
      <p style={{ margin: "0", color: "#3a4659" }}>{s.desc}</p>
      <div><p style={{ margin: "0 0 4px", fontSize: "13px", fontWeight: "600", color: "#173b6c" }}>Гарах үр дүн</p><p style={{ margin: "0 0 12px", fontSize: "15px" }}>{s.out}</p><p style={{ margin: "0", fontSize: "13px", color: "#586477" }}>{s.who}</p></div>
      </article>
      </Fragment>))}
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 32px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Аль үйлчилгээ танд тохирох вэ</h2>
      <div className="cols3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px" }}>
      <Link href="/diagnostic" style={{ display: "block", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px", color: "#0d1b2a", textDecoration: "none" }}><p style={{ margin: "0 0 10px", fontSize: "15px", color: "#586477" }}>“Систем олон ч тохирох эсэхийг мэдэхгүй байна”</p><strong style={{ fontSize: "18px", color: "#173b6c" }}>→ Системийн оношилгоо</strong></Link>
      <Link href="/contact" style={{ display: "block", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px", color: "#0d1b2a", textDecoration: "none" }}><p style={{ margin: "0 0 10px", fontSize: "15px", color: "#586477" }}>“Компани өсөж байгаа ч чиглэл, бүтэц тодорхойгүй”</p><strong style={{ fontSize: "18px", color: "#173b6c" }}>→ Стратеги, бизнес модель</strong></Link>
      <Link href="/contact" style={{ display: "block", background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px", color: "#0d1b2a", textDecoration: "none" }}><p style={{ margin: "0 0 10px", fontSize: "15px", color: "#586477" }}>“Шинэ систем авах гэж байна, шаардлагаа гаргах хэрэгтэй”</p><strong style={{ fontSize: "18px", color: "#173b6c" }}>→ Системийн шаардлага, сонголт</strong></Link>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "24ch" }}>Аль үйлчилгээнээс эхлэхээ хамтдаа шийдье</h2>
      <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Уулзалт товлох</Link>
      </div>
      </section>
    </>
  );
}
