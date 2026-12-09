import Link from 'next/link';

// ----------------------------------------------------------------------

export default function DiagnosticView() {
  return (
    <>
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 104px) 0 clamp(48px, 10vh, 96px)", background: "#0d1b2a", color: "#e9edf3" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)", gap: "64px", alignItems: "center" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#d2ad6a" }}>Системийн оношилгоо · эхлэх үйлчилгээ</p>
      <h1 className="h1" style={{ margin: "0 0 24px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(36px, min(4.4vw, 8vh), 60px)", lineHeight: "1.05", letterSpacing: "-0.02em", color: "#ffffff" }}>Танай системүүд танд хэр тохирч байна вэ?</h1>
      <p style={{ margin: "0 0 32px", fontSize: "18px", color: "rgba(233,237,243,0.76)", maxWidth: "52ch" }}>Олон систем ашигладаг ч бизнестээ тохирч байгаа эсэхийг мэдэхгүй байна уу? Бид одоо байгаа системүүдийг тань бие даан үнэлж, юуг хадгалах, сайжруулах, солихыг тодорхой зөвлөмжөөр гаргана.</p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
      <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#d2ad6a", color: "#0d1b2a", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Оношилгоо захиалах</Link>
      <Link href="/pricing" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", border: "1px solid rgba(233,237,243,0.35)", color: "#ffffff", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Үнэ тооцох</Link>
      </div>
      </div>
      <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "rgba(233,237,243,0.16)", border: "1px solid rgba(233,237,243,0.16)", borderRadius: "6px", overflow: "hidden" }}>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Хугацаа</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "18px", lineHeight: "1.3", color: "#ffffff" }}>Эхний уулзалтын дараа тогтооно</dd></div>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Төлбөр</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", color: "#ffffff" }}>Хүн цагаар</dd></div>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Баг</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", color: "#ffffff" }}>2–4 зөвлөх</dd></div>
      <div style={{ background: "#0d1b2a", padding: "24px" }}><dt style={{ fontSize: "13px", color: "rgba(233,237,243,0.6)" }}>Үр дүн</dt><dd style={{ margin: "6px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", color: "#ffffff" }}>Тайлан, зөвлөмж</dd></div>
      </dl>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 12px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Хэнд хэрэгтэй вэ</h2>
      <p style={{ margin: "0 0 40px", color: "#586477", maxWidth: "60ch" }}>Доорх нөхцөлийн аль нэг танд танил байвал оношилгоо хамгийн оновчтой эхлэл болно.</p>
      <ul className="cols5" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "16px" }}>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>Үүрэг нь давхардсан олон систем ашигладаг</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>Системийн дутууг Excel-ээр нөхөж байна</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>Тайлан гаргахад олон хоног зарцуулдаг</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>Лиценз, засвар үйлчилгээний зардал өндөр</li>
      <li style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "22px", fontSize: "15.5px" }}>Шинэ систем рүү шилжихээр төлөвлөж байна</li>
      </ul>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0", background: "#eceff4" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Юуг шалгах вэ</h2>
      <div className="cols3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "32px 40px" }}>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Бизнесийн тохирц</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Систем таны процесс, стратегийг дэмжиж байна уу, эсвэл процесс систем рүү тохируулагдсан уу.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Давхардал, цоорхой</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Ижил үүрэгтэй систем, гараар хийгддэг ажлууд, системгүй үлдсэн процессууд.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Өгөгдөл, тайлан</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Мастер дата, өгөгдлийн чанар, нэг эх сурвалжтай тайлан гаргах боломж.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Интеграци</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Системүүд хоорондоо хэрхэн холбогдож, өгөгдөл дамжуулж байгаа.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Хэрэглээ, ур чадвар</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Ажилтнууд системийг бүрэн ашиглаж чадаж байгаа эсэх, сургалтын хэрэгцээ.</p></div>
      <div style={{ borderTop: "2px solid #173b6c", paddingTop: "18px" }}><h3 style={{ margin: "0 0 6px", fontSize: "19px" }}>Зардал, гэрээ</h3><p style={{ margin: "0", color: "#586477", fontSize: "15.5px" }}>Лиценз, засвар үйлчилгээний зардал, нийлүүлэгчийн гэрээний нөхцөл, эрсдэл.</p></div>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "96px 0" }}>
      <div className="wrap">
      <h2 style={{ margin: "0 0 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px" }}>Явц</h2>
      <ol className="cols5" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "0", border: "1px solid #d6dce6", borderRadius: "6px", overflow: "hidden", background: "#ffffff" }}>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>01</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Танилцах уулзалт</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>Зорилго, асуудал, хүрээг тохирно.</p></li>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>02</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Системийн бүртгэл</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>Бүх систем, хэрэглэгч, холболтыг жагсаана.</p></li>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>03</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Ярилцлага, ажиглалт</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>Хэрэглэгчидтэй ярилцаж, ажлыг ажиглана.</p></li>
      <li style={{ padding: "24px", borderRight: "1px solid #d6dce6" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>04</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Үнэлгээ</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>Зургаан чиглэлээр систем бүрийг үнэлнэ.</p></li>
      <li style={{ padding: "24px" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "28px", color: "#a9803f" }}>05</span><h3 style={{ margin: "10px 0 6px", fontSize: "17px" }}>Тайлан, зөвлөмж</h3><p style={{ margin: "0", fontSize: "14.5px", color: "#586477" }}>Удирдлагад танилцуулж, дараагийн алхмыг санална.</p></li>
      </ol>
      </div>
      </section>

      <section className="sec" style={{ padding: "0 0 96px" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.8fr) minmax(0, 2fr)", gap: "48px", alignItems: "start" }}>
      <div>
      <h2 style={{ margin: "0 0 12px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px" }}>Тайлан ямар харагдах вэ</h2>
      <p style={{ margin: "0", color: "#586477" }}>Систем бүрд тохирцын үнэлгээ, тодорхой санал өгнө. Доорх нь бүтцийн жишээ бөгөөд бодит харилцагчийн мэдээлэл биш.</p>
      </div>
      <div className="tblwrap" style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", borderBottom: "1px solid #d6dce6" }}><strong style={{ fontSize: "14px" }}>Системийн үнэлгээ</strong><span style={{ fontSize: "12px", fontWeight: "600", color: "#8a6730", background: "#f6efe2", padding: "2px 10px", borderRadius: "6px" }}>Жишээ</span></div>
      <table className="tbl">
      <thead><tr><th>Систем</th><th>Чиглэл</th><th>Тохирц</th><th>Санал</th></tr></thead>
      <tbody>
      <tr><td>ERP</td><td>Санхүү, нөөц</td><td><span style={{ color: "#1f6b46", fontWeight: "600" }}>Сайн</span></td><td>Хадгалах, тайлангийн модуль нэмэх</td></tr>
      <tr><td>CRM</td><td>Борлуулалт</td><td><span style={{ color: "#8a6730", fontWeight: "600" }}>Дунд</span></td><td>Процессыг шинэчилж, тохиргоо өөрчлөх</td></tr>
      <tr><td>Excel хүснэгтүүд</td><td>Төлөвлөлт</td><td><span style={{ color: "#a23b3b", fontWeight: "600" }}>Сул</span></td><td>ERP-ийн төлөвлөлтийн модуль руу шилжүүлэх</td></tr>
      <tr><td>Цалингийн систем</td><td>Хүний нөөц</td><td><span style={{ color: "#8a6730", fontWeight: "600" }}>Дунд</span></td><td>ERP-тэй интеграци хийх</td></tr>
      </tbody>
      </table>
      </div>
      </div>
      </section>

      <section className="sec" style={{ padding: "80px 0", background: "#173b6c", color: "#ffffff" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", maxWidth: "22ch" }}>Системүүдээ нэг дор харж, зөв шийдвэр гаргая</h2>
      <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#ffffff", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Оношилгоо захиалах</Link>
      </div>
      </section>
    </>
  );
}
