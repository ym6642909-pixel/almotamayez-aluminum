"use client";

import { useEffect, useState } from "react";

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);

export default function HomePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    location: "",
    serviceType: "KITCHEN",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) setSuccess(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main dir="rtl">
      <header className="site-header">
        <div className="wrap hrow">
          <div className="brand">
            <div className="mark">
              <i />
            </div>
            <div>
              <div className="brand-name">المتميز</div>
              <div className="brand-sub">للألومنيوم</div>
            </div>
          </div>
          <nav className="nav-main">
            <a href="#services">خدماتنا</a>
            <a href="#quote">طلب تسعير</a>
            <a href="#contact">اتصل بنا</a>
          </nav>
          <a href="#quote" className="btn-head">
            طلب تسعير
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="tag rise" style={{ "--d": "0ms" } as React.CSSProperties}>
              المتميز للألومنيوم
            </div>
            <h1 className="rise" style={{ "--d": "90ms" } as React.CSSProperties}>
              رقي الألومنيوم يبدأ من <span className="goldtext">المتميز</span>
            </h1>
            <p className="lead rise" style={{ "--d": "180ms" } as React.CSSProperties}>
              تصميم وتصنيع المطابخ، الشبابيك، والأبواب بأعلى معايير الجودة
            </p>
            <div className="cta-row rise" style={{ "--d": "270ms" } as React.CSSProperties}>
              <a href="#quote" className="btn btn-primary">
                <span className="disc">
                  <ArrowIcon />
                </span>
                اطلب عرض سعر
              </a>
              <a href="https://wa.me/201000000000" className="btn btn-ghost">
                <span className="wa-ring">
                  <WhatsAppIcon />
                </span>
                <span className="label">واتساب</span>
              </a>
            </div>
          </div>
          <div className="visual rise" style={{ "--d": "200ms" } as React.CSSProperties}>
            <span>
              مكان صورة رئيسية
              <br />
              صورة من شغلكم (مطبخ أو واجهة)
              <br />
              <small style={{ color: "#6E695E" }}>مفيش صور عندي</small>
            </span>
          </div>
        </div>
        <div className="wrap chips">
          <div className="chip">مطابخ ألومنيوم</div>
          <div className="chip">شبابيك ألومنيوم</div>
          <div className="chip">أبواب ألومنيوم</div>
          <div className="chip">صيانة</div>
        </div>
      </section>

      <section className="blk" id="services">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <h2>
                <span className="u" />
                خدماتنا
              </h2>
            </div>
            <div className="sec-note">
              العناوين دي جاية من اختيارات الفورم بتاعتك. وصف كل خدمة لسه محتاج تكتبه.
            </div>
          </div>
          <div className="svc">
            {[
              { n: "01", t: "مطابخ ألومنيوم" },
              { n: "02", t: "شبابيك ألومنيوم" },
              { n: "03", t: "أبواب ألومنيوم" },
              { n: "04", t: "صيانة" },
            ].map((s, i) => (
              <div
                className="scard"
                key={s.n}
                data-reveal
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
              >
                <div className="wm">{s.n}</div>
                <h3>{s.t}</h3>
                <div className="slot">الوصف لسه مش مكتوب</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blk" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <h2>
                <span className="u" />
                من شغلنا
              </h2>
            </div>
            <div className="sec-note">
              مكان لصور المشاريع. هتتحط هنا لما تبعتلي صور من شغلكم.
            </div>
          </div>
          <div className="gallery">
            {[0, 1, 2].map((i) => (
              <div
                className="gitem"
                key={i}
                data-reveal
                style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
              >
                مكان صورة
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="blk quote" id="quote">
        <div className="wrap qgrid">
          <div className="qintro" data-reveal>
            <h2>
              <span className="u" />
              طلب عرض سعر
            </h2>
            <div className="slotblock">
              مكان لجملة تعريفية قصيرة (لو حابب تكتبها) — مش موجودة عندي.
            </div>
            <div className="qalt">
              <div className="lbl">أو</div>
              <a href="https://wa.me/201000000000" className="btn btn-ghost">
                <span className="wa-ring">
                  <WhatsAppIcon />
                </span>
                <span className="label">واتساب</span>
              </a>
              <div className="num">الرقم الحالي على الموقع لسه مؤقت: 201000000000</div>
            </div>
          </div>

          <div
            className="formcard"
            data-reveal
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            {success ? (
              <div className="success">تم استلام طلبك بنجاح. سيتواصل معك فريقنا قريباً.</div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="fullName">الاسم</label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="الاسم بالكامل"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">الهاتف</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="رقم الهاتف"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="serviceType">نوع الخدمة</label>
                  <select
                    id="serviceType"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  >
                    <option value="KITCHEN">مطابخ ألومنيوم</option>
                    <option value="WINDOW">شبابيك ألومنيوم</option>
                    <option value="DOOR">أبواب ألومنيوم</option>
                    <option value="MAINTENANCE">صيانة</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="description">التفاصيل</label>
                  <textarea
                    id="description"
                    rows={4}
                    placeholder="تفاصيل الطلب والمقاسات"
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-send" disabled={isSubmitting}>
                  <span>{isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"}</span>
                  <span className="disc">
                    <ArrowIcon />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="blk" id="contact">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div>
              <h2>
                <span className="u" />
                اتصل بنا
              </h2>
            </div>
            <div className="sec-note">
              كل بيانات التواصل ناقصة، فسبتها فاضية بدل ما أخترعها.
            </div>
          </div>
          <div className="cgrid">
            {[
              { l: "العنوان", p: "مكان العنوان — لسه مش مكتوب" },
              { l: "رقم الهاتف", p: "مكان الرقم — لسه مش مكتوب" },
              { l: "مواعيد العمل", p: "مكان المواعيد — لسه مش مكتوبة" },
            ].map((c, i) => (
              <div
                className="cslot"
                key={c.l}
                data-reveal
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
              >
                <div className="lbl">{c.l}</div>
                <div className="ph">{c.p}</div>
              </div>
            ))}
          </div>
          <div className="wa-band" data-reveal>
            <div className="t">
              تحب تكلمنا على واتساب؟
              <small>الرقم الحالي على الموقع لسه مؤقت: 201000000000</small>
            </div>
            <a href="https://wa.me/201000000000" className="btn-dark">
              <span className="disc">
                <WhatsAppIcon />
              </span>
              افتح واتساب
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <div className="frow">
            <div className="fbrand">المتميز للألومنيوم</div>
            <nav className="fnav">
              <a href="#services">خدماتنا</a>
              <a href="#quote">طلب تسعير</a>
              <a href="#contact">اتصل بنا</a>
            </nav>
          </div>
          <div className="fnote">
            تصميم وتصنيع المطابخ، الشبابيك، والأبواب بأعلى معايير الجودة
          </div>
        </div>
      </footer>
    </main>
  );
}
