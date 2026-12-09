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

const WA_NUMBER = "201208197770";

const SERVICE_LABELS: Record<string, string> = {
  KITCHEN: "مطابخ ألومنيوم",
  WINDOW: "شبابيك ألومنيوم",
  DOOR: "أبواب ألومنيوم",
  MAINTENANCE: "صيانة",
};

type QuoteForm = {
  fullName: string;
  phone: string;
  location: string;
  serviceType: string;
  description: string;
};

function buildWhatsAppText(data: QuoteForm) {
  const lines = [
    "طلب عرض سعر جديد من الموقع",
    `الاسم: ${data.fullName.trim()}`,
    `الهاتف: ${data.phone.trim()}`,
    `نوع الخدمة: ${SERVICE_LABELS[data.serviceType] ?? data.serviceType}`,
  ];
  if (data.location.trim()) lines.push(`الموقع: ${data.location.trim()}`);
  lines.push(`التفاصيل: ${data.description.trim()}`);
  return lines.join("\n");
}

const CONTACT_SLOTS: { l: string; p: string; href?: string }[] = [
  {
    l: "العنوان",
    p: "وراق الحضر، إمبابة، الجيزة",
    href: "https://maps.app.goo.gl/oVBdQikybcZMcs3m6",
  },
  { l: "مواعيد العمل", p: "مكان المواعيد — لسه مش مكتوبة" },
];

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
  const [saveError, setSaveError] = useState(false);
  const [waHref, setWaHref] = useState("");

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
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSaveError(false);
    setWaHref("");

    // Open the tab now, inside the submit gesture, so the browser does not
    // treat the later navigation as a blocked popup.
    const waTab = typeof window !== "undefined" ? window.open("", "_blank") : null;
    if (waTab) {
      try {
        waTab.document.write(
          '<!doctype html><meta charset="utf-8"><title>واتساب</title><body style="font-family:system-ui;background:#1a1a1a;color:#f3efe6;display:flex;align-items:center;justify-content:center;height:100vh;margin:0">جاري تجهيز رسالة واتساب…</body>'
        );
      } catch {
        // a blank tab is fine without the placeholder
      }
    }

    const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildWhatsAppText(formData))}`;

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        setSaveError(true);
      }
    } catch (error) {
      console.error(error);
      setSaveError(true);
    }

    setWaHref(href);
    if (waTab && !waTab.closed) {
      waTab.location.href = href;
    }
    setIsSubmitting(false);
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
              <a href="https://wa.me/201208197770" className="btn btn-ghost">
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
          </div>
          <div className="svc">
            {[
              {
                n: "01",
                t: "مطابخ ألومنيوم",
                d: "مطابخ ألومنيوم تُفصَّل على مقاس المكان، بتشطيب مقاوم للرطوبة والبخار وسهل التنظيف، من الوحدات العلوية والسفلية إلى الأدراج والرفوف.",
              },
              {
                n: "02",
                t: "شبابيك ألومنيوم",
                d: "شبابيك ألومنيوم بمقاسات تناسب فتحات المكان، مع اختيار الزجاج والسلك، وتشطيب يساعد على تقليل الصوت والحرارة من الخارج.",
              },
              {
                n: "03",
                t: "أبواب ألومنيوم",
                d: "أبواب ألومنيوم للمداخل والشرفات والحمامات، بمقاسات مضبوطة ومفصلات وأقفال مناسبة، وتشطيب يكمّل ديكور المكان.",
              },
              {
                n: "04",
                t: "صيانة",
                d: "صيانة وضبط الشبابيك والأبواب: تغيير المفصلات والكوالين، واستبدال السلك أو الزجاج، وضبط الفتح والقفل.",
              },
            ].map((s, i) => (
              <div
                className="scard"
                key={s.n}
                data-reveal
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
              >
                <div className="wm">{s.n}</div>
                <h3>{s.t}</h3>
                <p className="sdesc">{s.d}</p>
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
              <a href="https://wa.me/201208197770" className="btn btn-ghost">
                <span className="wa-ring">
                  <WhatsAppIcon />
                </span>
                <span className="label">واتساب</span>
              </a>
            </div>
          </div>

          <div
            className="formcard"
            data-reveal
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            {success ? (
              <div className="success">
                تم استلام طلبك بنجاح. سيتواصل معك فريقنا قريباً.
                {waHref ? (
                  <a className="wa-fallback" href={waHref} target="_blank" rel="noopener noreferrer">
                    لو صفحة واتساب مفتحتش، اضغط هنا لإرسال الطلب
                  </a>
                ) : null}
              </div>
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
                {saveError ? (
                  <p className="formerr">
                    حصلت مشكلة وإحنا بنحفظ الطلب، لكن التفاصيل كلها جاهزة في رسالة واتساب.
                    {waHref ? (
                      <a className="wa-fallback" href={waHref} target="_blank" rel="noopener noreferrer">
                        افتح واتساب
                      </a>
                    ) : null}
                  </p>
                ) : null}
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
              مواعيد العمل لسه ناقصة، فسبتها فاضية بدل ما أخترعها.
            </div>
          </div>
          <div className="cgrid">
            {CONTACT_SLOTS.map((c, i) => (
              <div
                className="cslot"
                key={c.l}
                data-reveal
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
              >
                <div className="lbl">{c.l}</div>
                <div className="ph">
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer">
                      {c.p}
                    </a>
                  ) : (
                    c.p
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="wa-band" data-reveal>
            <div className="t">
              تحب تكلمنا على واتساب؟
            </div>
            <a href="https://wa.me/201208197770" className="btn-dark">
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
          <div className="fcontact">
            <span className="lbl">البريد الإلكتروني</span>
            <a className="ph" href="mailto:ym6642909@gmail.com">ym6642909@gmail.com</a>
          </div>
          <div className="fnote">
            تصميم وتصنيع المطابخ، الشبابيك، والأبواب بأعلى معايير الجودة
          </div>
        </div>
      </footer>
    </main>
  );
}
