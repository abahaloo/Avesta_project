"use client";

import { useState, useEffect } from "react";

export default function ProductsPage() {
  const categories = ["همه", "لباس", "کیف", "اکسسوری", "عطر", "جواهرات"];
  const sortOptions = [
    { label: "بدون مرتب‌سازی", value: "" },
    { label: "قیمت صعودی", value: "asc" },
    { label: "قیمت نزولی", value: "desc" },
    { label: "حروف الفبا", value: "alpha" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [sortType, setSortType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  // دریافت داده از API
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(`/api/products?category=${selectedCategory}&sort=${sortType}&search=${searchTerm}`);
      

      if (!res.ok) {
        console.error("❌ API error:", res.status);
        return;
      }

      
      
      const data = await res.json();
      setProducts(data);
      setVisibleCount(6);
    };
    fetchProducts();
  }, [selectedCategory, sortType, searchTerm]);

  // اسکرول بی‌نهایت
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 &&
        visibleCount < products.length
      ) {
        setVisibleCount((prev) => prev + 6);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleCount, products.length]);

  const visibleProducts = products.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-[#fdfcf9] text-[#333] px-10 py-16">
      {/* Brand Signature */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-4 h-4 bg-[#d4af37] rounded-full"></div>
        <h1 className="text-4xl font-bold tracking-tight text-[#d4af37]">AVESTA</h1>
      </div>

      <div className="h-[2px] bg-gradient-to-l from-[#d4af37] to-transparent mb-12"></div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-10 items-center">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-[#d4af37] rounded-full px-6 py-2 text-[#d4af37] bg-transparent"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          className="border border-[#d4af37] rounded-full px-6 py-2 text-[#d4af37] bg-transparent"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="جستجوی محصول..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-[#d4af37] rounded-full px-6 py-2 text-[#333] placeholder-[#999] flex-1"
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {visibleProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-[#e0dcd5] rounded-xl p-6 shadow-sm hover:shadow-md transition-all"
          >
            <h2 className="text-xl font-semibold text-[#d4af37] mb-2">{p.title}</h2>
            <p className="text-sm text-[#555] mb-4">{p.description}</p>
            <div className="text-lg font-bold text-[#333] mb-2">{p.price} تومان</div>
            <div className="text-sm text-[#777] mb-4">دسته: {p.category}</div>
            <a
              href={`/products/${p.id}`}
              className="inline-block mt-4 text-[#d4af37] font-semibold hover:underline"
            >
              مشاهده محصول →
            </a>
          </div>
        ))}
      </div>

      {visibleCount < products.length && (
        <div className="text-center mt-10 text-[#d4af37] font-semibold">در حال بارگذاری محصولات بیشتر...
        </div>
      )}
    </div>
  );
}