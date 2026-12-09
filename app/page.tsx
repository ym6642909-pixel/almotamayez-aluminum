"use client";

import { useState } from "react";
import { ArrowLeft, Phone, MessageCircle } from "lucide-react";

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
    <main className="min-h-screen bg-[#FAFAFA] text-right" dir="rtl">
      {/* Header */}
      <header className="bg-[#1A1A1A] text-white p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#D4AF37]">المتميز</h1>
          <nav className="hidden md:flex gap-6">
            <a href="#services" className="hover:text-[#D4AF37]">خدماتنا</a>
            <a href="#quote" className="hover:text-[#D4AF37]">طلب تسعير</a>
            <a href="#contact" className="hover:text-[#D4AF37]">اتصل بنا</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#1A1A1A] text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            رقي الألومنيوم يبدأ من <span className="text-[#D4AF37]">المتميز</span>
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            تصميم وتصنيع المطابخ، الشبابيك، والأبواب بأعلى معايير الجودة
          </p>
          <div className="flex justify-center gap-4 flex-col sm:flex-row">
            <a href="#quote" className="bg-[#D4AF37] text-black px-8 py-3 rounded font-bold hover:bg-yellow-600 transition">
              اطلب عرض سعر
            </a>
            <a href="https://wa.me/201000000000" className="bg-green-600 text-white px-8 py-3 rounded font-bold hover:bg-green-700 transition flex items-center justify-center gap-2">
              <MessageCircle size={20} /> واتساب
            </a>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="py-16 container mx-auto px-4">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl border-t-4 border-[#D4AF37]">
          <h3 className="text-3xl font-bold mb-6 text-[#1A1A1A]">طلب عرض سعر</h3>
          {success ? (
            <div className="bg-green-100 text-green-800 p-4 rounded text-center">
              تم استلام طلبك بنجاح. سيتواصل معك فريقنا قريباً.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="الاسم بالكامل"
                required
                className="w-full p-3 border rounded focus:border-[#D4AF37] outline-none"
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
              <input
                type="tel"
                placeholder="رقم الهاتف"
                required
                className="w-full p-3 border rounded focus:border-[#D4AF37] outline-none"
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
              <select
                className="w-full p-3 border rounded focus:border-[#D4AF37] outline-none"
                onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
              >
                <option value="KITCHEN">مطابخ ألومنيوم</option>
                <option value="WINDOW">شبابيك ألومنيوم</option>
                <option value="DOOR">أبواب ألومنيوم</option>
                <option value="MAINTENANCE">صيانة</option>
              </select>
              <textarea
                placeholder="تفاصيل الطلب والمقاسات"
                required
                rows={4}
                className="w-full p-3 border rounded focus:border-[#D4AF37] outline-none"
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#1A1A1A] text-[#D4AF37] py-3 rounded font-bold hover:bg-black transition disabled:opacity-50"
              >
                {isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/201000000000" className="fixed bottom-6 left-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 z-50">
        <MessageCircle size={24} />
      </a>
    </main>
  );
}
