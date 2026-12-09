import Link from 'next/link';

// ----------------------------------------------------------------------

export default function ApproachView() {
  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 96px) 0 clamp(40px, 7vh, 72px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#8a6730" }}>Арга зүй</p>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em" }}>Стратегиас систем хүртэл дөрвөн шат</h1>
      </div>
      <p style={{ margin: "0", fontSize: "18px", color: "#586477", maxWidth: "50ch" }}>Шат бүр өмнөхийнхөө үр дүнд тулгуурлаж, дараагийнхаа суурийг тавина. Танай байгууллага аль шатанд байгаагаас хамаарч аль ч шатнаас эхэлж болно.</p>
      </div>
      </section>

      <section className="sec" style={{ padding: "40px 0 96px" }}>
      <div className="wrap">
      <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>1</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Стратеги</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>Бизнесийн өнөөгийн байдлыг үнэлж, хүрэх зорилго, тэргүүлэх чиглэл, хэмжих үзүүлэлтийг тодорхойлно.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Юу хийх вэ</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>Удирдлага, гол ажилтнуудтай ярилцлага</li><li>Зах зээл, өрсөлдөгчийн шинжилгээ</li><li>Зорилт, KPI-ийн тогтолцоо</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Гарах үр дүн</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>Стратегийн төлөвлөгөө</li><li>Зорилт ба KPI</li><li>Хэрэгжүүлэх замын зураг</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Оролцох мэргэжилтэн: стратеги менежмент, дата шинжилгээ</p></div>
      </li>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>2</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Бизнес модель</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>Стратегийг хэрэгжүүлэх бизнес моделийг боловсруулна: хэнд, ямар үнэ цэнэ, ямар сувгаар хүргэж, хэрхэн орлого олох.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Юу хийх вэ</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>Үнэ цэнийн санал, харилцагчийн сегмент</li><li>Орлого, зардлын бүтцийн загвар</li><li>Байгууллагын бүтэц, түншлэл</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Гарах үр дүн</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>Бизнес моделийн канвас</li><li>Орлого, зардлын бүтэц</li><li>Байгууллагын бүтэц</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Оролцох мэргэжилтэн: стратеги, бүтээгдэхүүн ба маркетинг, бизнесийн эрх зүй</p></div>
      </li>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>3</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Бизнес процесс</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>Бизнес модельд тулгуурласан процессуудыг зураглаж, давхардал, цоорхойг арилгаж, үүрэг хариуцлагыг тодорхой болгоно.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Юу хийх вэ</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>Өдөр, сар, жилийн бүх процессын зураглал</li><li>Ажлын байр бүрийн хүн цаг, бүтээмж</li><li>Журам, стандарт, KPI-тэй холбох</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Гарах үр дүн</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>Процессын зураглал</li><li>Үүрэг, хариуцлагын матриц</li><li>Журам, стандарт</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Оролцох мэргэжилтэн: хүний нөөц ба KPI, систем аналист</p></div>
      </li>

      <li className="stage" style={{ display: "grid", gridTemplateColumns: "260px minmax(0, 1fr) minmax(0, 1fr)", gap: "40px", padding: "48px 0", borderBottom: "1px solid #d6dce6" }}>
      <div><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "64px", lineHeight: "1", color: "#a9803f" }}>4</span><h2 style={{ margin: "16px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "30px" }}>Цахимжуулалт</h2></div>
      <div><p style={{ margin: "0 0 16px", fontSize: "16.5px", color: "#3a4659" }}>Процессуудыг тохирох системд шилжүүлж автоматжуулна: шаардлага тодорхойлох, систем сонгох, нэвтрүүлэх.</p><p style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Юу хийх вэ</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px", color: "#586477" }}><li>Системийн шаардлага, архитектур</li><li>Нийлүүлэгч, систем сонголт</li><li>Нэвтрүүлэлт, сургалт, мастер дата</li></ul></div>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "24px" }}><p style={{ margin: "0 0 10px", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Гарах үр дүн</p><ul style={{ margin: "0", paddingLeft: "18px", fontSize: "15px" }}><li>Системийн шаардлага</li><li>Систем сонголт, нэвтрүүлэлт</li><li>Автоматжуулалт</li></ul><p style={{ margin: "16px 0 0", fontSize: "14px", color: "#586477" }}>Оролцох мэргэжилтэн: систем аналист ба архитектур, дата шинжилгээ, эрх зүй</p></div>
      </li>
      </ol>

      <aside className="cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 2fr)", gap: "32px", alignItems: "center", marginTop: "48px", padding: "32px", background: "#0d1b2a", color: "#e9edf3", borderRadius: "6px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "26px", color: "#ffffff" }}>Өөрчлөлтийн менежмент шат бүрт</h2>
      <p style={{ margin: "0", fontSize: "16px", color: "rgba(233,237,243,0.78)" }}>Шинэ стратеги, процесс, системийг хүмүүс хүлээн авч хэрэглэж байж үр дүнгээ өгнө. Иймд ажилтнуудын оролцоо, сургалт, харилцааг эхнээс нь төлөвлөж, шат бүрт хэрэгжүүлнэ.</p>
      </aside>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Хамтран ажиллах явц</h2>
      <ol className="cols4" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px" }}>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Алхам 1</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Танилцах уулзалт</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Асуудал, хүлээж буй үр дүнг сонсож, аль шатнаас эхлэхийг тохирно.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Алхам 2</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Ажлын хүрээ, хүн цаг</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Ажлын төрөл тус бүрийн цагийг тооцож, гэрээнд тусгана.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Алхам 3</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Гүйцэтгэл, тайлан</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Тохирох мэргэжилтнүүд ажиллаж, сар бүр цагийн тайлан гаргана.</p></li>
      <li style={{ borderTop: "2px solid #0d1b2a", paddingTop: "20px" }}><span style={{ fontWeight: "600", color: "#8a6730" }}>Алхам 4</span><h3 style={{ margin: "8px 0 6px", fontSize: "18px" }}>Хүлээлгэн өгөх</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Үр дүн, баримт бичгийг хүлээлгэн өгч, хэвшүүлэхэд дэмжинэ.</p></li>
      </ol>
      <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", marginTop: "48px", padding: "0 24px", borderRadius: "6px", background: "#173b6c", color: "#ffffff", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Танилцах уулзалт товлох</Link>
      </div>
      </section>
    </>
  );
}
