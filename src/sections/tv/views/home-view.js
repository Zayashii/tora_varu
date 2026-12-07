import Link from 'next/link';

// ----------------------------------------------------------------------

export default function HomeView() {
  return (
    <>
      {/* Hero */}
      <section className="sec" style={{ padding: "clamp(40px, 9vh, 104px) 0 clamp(48px, 10vh, 112px)", borderBottom: "1px solid #d6dce6" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "72px", alignItems: "center" }}>
      <div>
      <h1 className="h1" style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "clamp(44px, min(5.6vw, 10vh), 80px)", lineHeight: "1.02", letterSpacing: "-0.025em", maxWidth: "11ch" }}>Стратегиас систем хүртэл</h1>
      <p style={{ margin: "24px 0 0", fontSize: "19px", color: "#586477", maxWidth: "50ch" }}>Бизнесийн стратеги, менежмент, дижитал шилжилтийн зөвлөх баг. Стратегийг бизнес модель, процесс болгон задалж, тэдгээрийг цахимжуулж автоматжуулах хүртэл нь хамт хэрэгжүүлнэ.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
      <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#173b6c", color: "#ffffff", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Уулзалт товлох</Link>
      <Link href="/diagnostic" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", border: "1.5px solid #173b6c", color: "#173b6c", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Системийн оношилгоо</Link>
      </div>
      <dl style={{ display: "flex", flexWrap: "wrap", gap: "16px 40px", margin: "44px 0 0", paddingTop: "24px", borderTop: "1px solid #d6dce6", maxWidth: "520px" }}>
      <div style={{ display: "flex", flexDirection: "column-reverse" }}><dt style={{ fontSize: "14px", color: "#586477" }}>мэргэжилтэн</dt><dd style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.1", color: "#173b6c" }}>10</dd></div>
      <div style={{ display: "flex", flexDirection: "column-reverse" }}><dt style={{ fontSize: "14px", color: "#586477" }}>мэргэшлийн чиглэл</dt><dd style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.1", color: "#173b6c" }}>6</dd></div>
      <div style={{ display: "flex", flexDirection: "column-reverse" }}><dt style={{ fontSize: "14px", color: "#586477" }}>жилийн туршлага</dt><dd style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.1", color: "#173b6c" }}>10+</dd></div>
      </dl>
      </div>
      <ol className="cascade" aria-label="Стратегиас систем хүртэлх дөрвөн давхарга" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
      <li style={{ marginRight: "18%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#0d1b2a", color: "#ffffff" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #ffffff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>1</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Стратеги</span><span style={{ fontSize: "14px", opacity: "0.78" }}>Зорилго, зорилт, KPI</span></span></li>
      <li style={{ marginLeft: "6%", marginRight: "12%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#173b6c", color: "#ffffff" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #ffffff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>2</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Бизнес модель</span><span style={{ fontSize: "14px", opacity: "0.78" }}>Үнэ цэнэ, орлого, түнш</span></span></li>
      <li style={{ marginLeft: "12%", marginRight: "6%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#2d5b94", color: "#ffffff" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #ffffff", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>3</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Бизнес процесс</span><span style={{ fontSize: "14px", opacity: "0.78" }}>Урсгал, үүрэг, стандарт</span></span></li>
      <li style={{ marginLeft: "18%", display: "flex", alignItems: "center", gap: "16px", minHeight: "84px", padding: "16px 22px", borderRadius: "6px", background: "#ffffff", color: "#0d1b2a", border: "1.5px solid #173b6c" }}><span style={{ flex: "none", width: "30px", height: "30px", border: "1.5px solid #a9803f", color: "#a9803f", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "14px", fontWeight: "600" }}>4</span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Систем</span><span style={{ fontSize: "14px", color: "#586477" }}>Цахимжуулалт, автоматжуулалт</span></span></li>
      </ol>
      </div>
      </section>

      {/* Clients */}
      <section style={{ padding: "36px 0", borderBottom: "1px solid #d6dce6", background: "#ffffff" }}>
      <div className="wrap stack-m" style={{ display: "flex", alignItems: "center", gap: "40px" }}>
      <p style={{ margin: "0", flex: "none", fontSize: "14px", fontWeight: "600", color: "#586477" }}>Хамтран ажилласан</p>
      <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "12px 40px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px", color: "#3a4659" }}>
      <li>Бичил Глобус</li><li>АПУ ХК</li><li>Талх Чихэр ХК</li><li>Жи Эс Пи ББСБ</li><li>Соно</li><li>Мерчант Коммерси</li>
      </ul>
      </div>
      </section>

      {/* Approach */}
      <section className="sec" style={{ padding: "112px 0" }}>
      <div className="wrap">
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end", marginBottom: "56px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Ажлын арга: дөрвөн шат</h2>
      <p style={{ margin: "0", fontSize: "17.5px", color: "#586477", maxWidth: "52ch" }}>Шат бүр өмнөх шатныхаа үр дүнд тулгуурлана. Аль ч шатнаас нь эхлэн хамтарч ажиллах боломжтой.</p>
      </div>
      <ol className="cols4" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", borderTop: "2px solid #0d1b2a" }}>
      <li style={{ padding: "32px 28px 8px 0" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>1</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Стратеги</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>Өнөөгийн байдлыг үнэлж, зорилго, тэргүүлэх чиглэл, хэмжих үзүүлэлтийг тодорхойлно.</p></li>
      <li style={{ padding: "32px 28px 8px", borderLeft: "1px solid #d6dce6" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>2</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Бизнес модель</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>Хэнд, ямар үнэ цэнэ, ямар сувгаар хүргэж, хэрхэн орлого олохыг загварчилна.</p></li>
      <li style={{ padding: "32px 28px 8px", borderLeft: "1px solid #d6dce6" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>3</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Бизнес процесс</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>Процессыг зураглаж, давхардал, цоорхойг арилгаж, үүрэг хариуцлагыг тодорхой болгоно.</p></li>
      <li style={{ padding: "32px 0 8px 28px", borderLeft: "1px solid #d6dce6" }}><span style={{ display: "block", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1", color: "#a9803f" }}>4</span><h3 style={{ margin: "18px 0 10px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Цахимжуулалт</h3><p style={{ margin: "0", fontSize: "15.5px", color: "#586477" }}>Процессыг тохирох системд шилжүүлж автоматжуулна: шаардлага, сонголт, нэвтрүүлэлт.</p></li>
      </ol>
      <Link href="/approach" style={{ display: "inline-block", marginTop: "36px", fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>Арга зүйг дэлгэрэнгүй үзэх</Link>
      </div>
      </section>

      {/* Diagnostic */}
      <section className="sec" style={{ padding: "112px 0", background: "#0d1b2a", color: "#e9edf3" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "80px", alignItems: "center" }}>
      <div>
      <p style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "#d2ad6a" }}>Системийн оношилгоо</p>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12", color: "#ffffff", maxWidth: "18ch" }}>Танай системүүд танд хэр тохирч байна вэ?</h2>
      <p style={{ margin: "24px 0 32px", fontSize: "17.5px", color: "rgba(233,237,243,0.74)", maxWidth: "50ch" }}>Ихэнх компани олон системтэй. Гэвч тэдгээр нь бизнест хэр тохирч, хаана давхардаж, хаана цоорхой үлдсэнийг тодорхой мэддэг нь цөөн.</p>
      <Link href="/diagnostic" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#d2ad6a", color: "#0d1b2a", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Оношилгооны тухай</Link>
      </div>
      <ul style={{ margin: "0", padding: "0", listStyle: "none", fontSize: "16px" }}>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>01</span>Бизнес процесстой нийцэж байгаа эсэх</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>02</span>Ажилтнууд бодитоор хэр ашиглаж байгаа</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>03</span>Өгөгдлийн чанар, давхардал</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>04</span>Системүүдийн хоорондын уялдаа</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>05</span>Лиценз, засвар үйлчилгээний зардал</li>
      <li style={{ display: "flex", gap: "14px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ color: "#d2ad6a", fontWeight: "600" }}>06</span>Гэрээ, өгөгдлийн эрх зүйн эрсдэл</li>
      </ul>
      </div>
      </section>

      {/* Services */}
      <section className="sec" style={{ padding: "112px 0" }}>
      <div className="wrap">
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "end", marginBottom: "56px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Үйлчилгээ</h2>
      <p style={{ margin: "0", fontSize: "17.5px", color: "#586477", maxWidth: "52ch" }}>Том, жижиг ямар ч салбарын бизнест стратегийн шийдвэрээс систем нэвтрүүлэх хүртэл.</p>
      </div>
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "64px" }}>
      <div>
      <h3 style={{ margin: "0", paddingBottom: "12px", borderBottom: "2px solid #0d1b2a", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Стратеги ба менежмент</h3>
      <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Стратегийн зөвлөгөө</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Бизнес модель боловсруулах</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Бизнес процессын хөгжүүлэлт</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Өөрчлөлтийн менежмент</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Бүтээмж ба KPI</li>
      </ul>
      </div>
      <div>
      <h3 style={{ margin: "0", paddingBottom: "12px", borderBottom: "2px solid #0d1b2a", fontSize: "14px", fontWeight: "600", color: "#173b6c" }}>Систем ба технологи</h3>
      <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Дижитал шилжилт, автоматжуулалт</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Системийн шинжилгээ, шаардлага</li>
      <li style={{ padding: "16px 0", borderBottom: "1px solid #d6dce6", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "20px" }}>Одоогийн системийн үнэлгээ</li>
      </ul>
      <Link href="/services" style={{ display: "inline-block", marginTop: "28px", fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>Бүх үйлчилгээг үзэх</Link>
      </div>
      </div>
      </div>
      </section>

      {/* Work */}
      <section className="sec" style={{ padding: "112px 0", background: "#eceff4" }}>
      <div className="wrap">
      <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "24px", marginBottom: "40px" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Сонгосон төслүүд</h2>
      <Link href="/work" style={{ fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>Бүх төслийг үзэх</Link>
      </div>
      <div className="cols3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }}>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Банк бус санхүү</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Хурган зээл</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Жижиг зээлдүүлэгчдэд зориулсан зээлийн удирдлагын систем: олголт, эргэн төлөлт, барьцаа, тайлан.</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Үйлдвэрлэл, худалдаа</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Ultimate ERP нэвтрүүлэлт</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>АПУ ХК-ийн охин компаниуд болон Талх Чихэр ХК-д ERP системийг өөрчлөн хөгжүүлж нэвтрүүлсэн.</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Спорт</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Сагсан бөмбөгийн анализ</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Тоглогч, бэлтгэл, тоглолтын мэдээллээс дасгалжуулагчид хэрэгтэй статистик гаргадаг систем.</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Систем хөгжүүлэлт</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Vivid Mongolia</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>vividmongolia.com системийг хөгжүүлж, ажиллуулж байна. [ТОВЧ ТАЙЛБАР]</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Систем хөгжүүлэлт</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Carely Mongolia</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>carelymongolia.com системийг хөгжүүлж, ажиллуулж байна. [ТОВЧ ТАЙЛБАР]</p></article>
      <article style={{ background: "#ffffff", borderRadius: "6px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "13.5px", fontWeight: "600", color: "#8a6730" }}>Дотоод бүтээгдэхүүн</span><h3 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "22px" }}>Ажил удирдлагын систем</h3><p style={{ margin: "0", fontSize: "15px", color: "#586477" }}>Даалгавар, хариуцагч, хугацааг хянах ажил удирдлагын систем.</p></article>
      </div>
      </div>
      </section>

      {/* Pricing teaser */}
      <section className="sec" style={{ padding: "112px 0" }}>
      <div className="wrap cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px", alignItems: "center" }}>
      <div>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "44px", lineHeight: "1.12" }}>Ил тод үнэ: хүн цагаар</h2>
      <p style={{ margin: "20px 0 24px", fontSize: "17.5px", color: "#586477", maxWidth: "46ch" }}>Гүйцэтгэсэн цагаа сар бүр тайлагнаж, зөвхөн бодит цагаар нэхэмжилнэ.</p>
      <Link href="/pricing" style={{ fontWeight: "600", fontSize: "15.5px", textUnderlineOffset: "5px" }}>Үнийн дэлгэрэнгүй</Link>
      </div>
      <div className="cols2" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
      <div style={{ background: "#ffffff", border: "1px solid #d6dce6", borderRadius: "6px", padding: "28px" }}><p style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>Судалгаа, гүйцэтгэл</p><p style={{ margin: "14px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px", lineHeight: "1", color: "#173b6c" }}>80,000₮</p><p style={{ margin: "6px 0 0", fontSize: "14px", color: "#586477" }}>нэг цаг</p></div>
      <div style={{ background: "#0d1b2a", borderRadius: "6px", padding: "28px", color: "#e9edf3" }}><p style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>Дүгнэлт, шийдвэр гаргалт</p><p style={{ margin: "14px 0 0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "40px", lineHeight: "1", color: "#d2ad6a" }}>155,000₮</p><p style={{ margin: "6px 0 0", fontSize: "14px", color: "rgba(233,237,243,0.74)" }}>нэг цаг</p></div>
      </div>
      </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 0 112px" }}>
      <div className="wrap">
      <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", padding: "48px", borderRadius: "6px", background: "#173b6c", color: "#ffffff" }}>
      <h2 style={{ margin: "0", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "600", fontSize: "34px", lineHeight: "1.2", maxWidth: "22ch" }}>Бизнесээ хаанаас эхлэхээ хамтдаа тодорхойлъё</h2>
      <Link href="/contact" style={{ flex: "none", display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "6px", background: "#d2ad6a", color: "#0d1b2a", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>Уулзалт товлох</Link>
      </div>
      </div>
      </section>
    </>
  );
}
