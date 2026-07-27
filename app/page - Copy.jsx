export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-[#faf6e9] text-[#2e2e2e] antialiased">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-10 pt-40 pb-32 text-right">
        <h2 className="text-6xl font-extrabold text-[#d4af37] mb-8 leading-tight">
          زیبایی در جزئیات ماندگار است
        </h2>
        <p className="text-xl text-[#4a4a4a] leading-relaxed max-w-3xl mb-12">
          پلتفرم لوکس مدیریت سوغات، بسته‌بندی و کیفیت محصولات ایرانی با طراحی سفید–طلایی و معماری مدرن.
        </p>
        <div className="flex gap-6">
          <a href="/products" className="px-10 py-4 bg-[#d4af37] text-white rounded-xl shadow-lg hover:bg-[#c19a2b] transition-all text-lg font-medium">
            مشاهده محصولات
          </a>
          <a href="/admin" className="px-10 py-4 border border-[#d4af37] text-[#d4af37] rounded-xl hover:bg-[#fff7e0] transition-all text-lg font-medium">
            ورود مدیر
          </a>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-10 py-24 grid md:grid-cols-3 gap-14">
        {[
          { title: "سوغات", desc: "مدیریت حرفه‌ای سوغات با جزئیات کامل و دسته‌بندی‌های سطح بالا." },
          { title: "بسته‌بندی", desc: "تعریف بسته‌بندی‌های لوکس با استانداردهای مدرن و طراحی چشم‌نواز." },
          { title: "کیفیت", desc: "مدیریت شاخص‌های کیفیت با دقت بالا و ارزیابی سطح پریمیوم." },
        ].map((item, i) => (
          <div key={i} className="bg-white/60 backdrop-blur-xl border border-[#d4af37]/30 rounded-3xl p-12 shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)] transition-all group">
            <h3 className="text-3xl font-bold text-[#d4af37] mb-6">{item.title}</h3>
            <p className="text-[#5a5a5a] leading-relaxed text-lg">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-[#d4af37]/30 text-[#a8a8a8]">
        © 2026 AVESTA — طراحی سفید–طلایی لوکس
      </footer>
    </main>
  );
}