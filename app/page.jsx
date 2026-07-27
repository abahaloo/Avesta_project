"use client";
import { useState, useEffect, useMemo } from "react";

export default function HomePage() {
  const [theme, setTheme] = useState("white");
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  // Ultra‑Performance particles
  const floatingParticles = useMemo(() => {
    return [...Array(12)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 1 + Math.random() * 1.5,
      delay: Math.random() * 1,
    }));
  }, []);

  const burstParticles = useMemo(() => {
    return [...Array(20)].map(() => ({
      x: (Math.random() - 0.5) * 180,
      y: (Math.random() - 0.5) * 180,
      duration: 0.4 + Math.random() * 0.3,
    }));
  }, []);

  const themeClasses = {
    white: "bg-white text-[#2e2e2e]",
    darkGold: "bg-[#1a1a1a] text-[#f5f5f5]",
    blackVelvet: "bg-black text-[#e6e6e6]",
  };

  return (
    <main className={`min-h-screen antialiased transition-colors duration-700 ${themeClasses[theme]}`}>

      {/* Loader */}
      {showLoader && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 animate-fadeOut">

          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none">
            {floatingParticles.map((p, i) => (
              <span
                key={i}
                className="absolute w-1 h-1 bg-[#d4af37] rounded-full opacity-50 animate-float"
                style={{
                  top: `${p.top}%`,
                  left: `${p.left}%`,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                }}
              ></span>
            ))}
          </div>

          {/* Explosion */}
          <div className="absolute inset-0 pointer-events-none">
            {burstParticles.map((p, i) => (
              <span
                key={i}
                className="absolute w-1 h-1 bg-[#d4af37] rounded-full opacity-80 animate-particleBurst"
                style={{
                  top: "50%",
                  left: "50%",
                  animationDuration: `${p.duration}s`,
                  animationDelay: "0.9s",
                  transform: `translate(${p.x}px, ${p.y}px)`,
                }}
              ></span>
            ))}
          </div>

          {/* Logo + waves */}
          <div className="relative flex flex-col items-center gap-6">

            <div className="absolute inset-0 w-[180px] h-[80px] opacity-40 animate-liquidGold bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>

            <div className="absolute inset-0 w-[220px] h-[100px] opacity-30 animate-liquidGoldSlow bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-[#d4af37] animate-glow relative z-10 tracking-wide">
              AVESTA
            </h1>

            <div className="w-10 h-10 md:w-14 md:h-14 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spinSlow"></div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 w-full z-40 flex items-center justify-between px-4 md:px-10 py-3 backdrop-blur-sm ${
          theme === "white"
            ? "bg-white/50 border-b border-[#d4af37]/20"
            : theme === "darkGold"
            ? "bg-[#1a1a1a]/50 border-b border-[#d4af37]/30"
            : "bg-black/50 border-b border-[#d4af37]/40"
        }`}
      >
        <h1 className="text-xl md:text-2xl font-extrabold text-[#d4af37] animate-glow">
          AVESTA
        </h1>

        <ul className="hidden md:flex gap-6 text-base font-medium">
          <li><a href="/" className="hover:text-[#d4af37]">خانه</a></li>
          <li><a href="/products" className="hover:text-[#d4af37]">محصولات</a></li>
          <li><a href="/about" className="hover:text-[#d4af37]">درباره ما</a></li>
          <li><a href="/contact"className="hover:text-[#d4af37]">تماس</a></li>
        </ul>

        {/* Theme Switcher */}
        <div className="flex gap-2">
          {["white", "darkGold", "blackVelvet"].map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`px-3 py-1.5 rounded-xl text-sm ${
                theme === t ? "bg-[#d4af37] text-black" : "bg-white/20 text-[#d4af37]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[90vh] md:h-screen flex items-center justify-center text-center overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/videos/golden-bg.mp4" type="video/mp4" />
        </video>

        <div className={`absolute inset-0 ${theme === "blackVelvet" ? "bg-black/40" : "bg-white/25"}`}></div>

        <div className="relative z-10 px-4 md:px-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#d4af37] mb-6 animate-glow">
            زیبایی در جزئیات ماندگار است
          </h2>

          <p className="text-base md:text-lg max-w-xl md:max-w-2xl mx-auto mb-10 text-[#e6e6e6]">
            پلتفرم لوکس مدیریت سوغات، بسته‌بندی و کیفیت محصولات ایرانی با طراحی سفید–طلایی و معماری مدرن.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="/products" className="px-8 py-3 md:px-10 md:py-4 rounded-xl bg-[#d4af37] text-white shadow-md hover:bg-[#b8922a] animate-glow">
              مشاهده محصولات
            </a>
            <a href="/admin" className="px-8 py-3 md:px-10 md:py-4 border border-[#d4af37] text-[#d4af37] rounded-xl hover:bg-[#fff7e0]">
              ورود مدیر
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 md:py-8 border-t border-[#d4af37]/30 text-[#a8a8a8] text-sm md:text-base">
        © 2026 AVESTA — نسخهٔ Ultra‑Performance
      </footer>
    </main>
  );
}