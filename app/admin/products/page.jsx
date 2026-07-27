"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminProducts() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    attributes: [],
    images: {
      main: "",
      gallery: []
    }
  });

  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  async function fetchProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function addAttribute() {
    setForm({
      ...form,
      attributes: [...form.attributes, { key: "", value: "" }]
    });
  }

  function removeAttribute(index) {
    const updated = [...form.attributes];
    updated.splice(index, 1);
    setForm({ ...form, attributes: updated });
  }

  function handleMainImage(e) {
    const file = e.target.files[0];
    if (!file) return;

    setForm({
      ...form,
      images: { ...form.images, main: URL.createObjectURL(file) }
    });
  }

  function handleGalleryImages(e) {
    const files = Array.from(e.target.files).slice(0, 4);
    const urls = files.map((f) => URL.createObjectURL(f));

    setForm({
      ...form,
      images: { ...form.images, gallery: urls }
    });
  }

  function removeGalleryImage(index) {
    const updated = [...form.images.gallery];
    updated.splice(index, 1);

    setForm({
      ...form,
      images: { ...form.images, gallery: updated }
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.images.main) {
      setError("تصویر اصلی محصول اجباری است");
      return;
    }

    if (form.images.gallery.length > 4) {
      setError("حداکثر ۴ تصویر گالری مجاز است");
      return;
    }

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error("Server error");

      await fetchProducts();

      setForm({
        title: "",
        price: "",
        description: "",
        category: "",
        attributes: [],
        images: { main: "", gallery: [] }
      });
    } catch {
      setError("خطا در ارتباط با سرور");
    }
  }

  async function handleDelete(id) {
    try {
      const res = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });

      if (!res.ok) throw new Error("Server error");

      await fetchProducts();
    } catch {
      setError("خطا در ارتباط با سرور");
    }
  }

  return (
    <div className="p-10 bg-white min-h-screen">

      {/* عنوان صفحه */}
      <h1 className="text-3xl font-bold mb-8 text-gray-900 tracking-tight border-b border-yellow-500 pb-3">
        افزودن محصول — AVESTA
      </h1>

      {/* فرم لوکس */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 max-w-3xl mx-auto bg-white/70 backdrop-blur-xl p-8 rounded-xl border border-yellow-300 shadow-lg"
      >

        {/* عنوان */}
        <div>
          <label className="font-semibold text-gray-700">عنوان محصول</label>
          <input
            className="text-black w-full mt-2 p-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-yellow-500"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>

        {/* قیمت */}
        <div>
          <label className="font-semibold text-gray-700">قیمت</label>
          <input
            className="text-black w-full mt-2 p-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-yellow-500"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
        </div>

        {/* توضیحات */}
        <div><label className="font-semibold text-gray-700">توضیحات</label>
          <textarea
            className="text-black w-full mt-2 p-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-yellow-500"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        {/* دسته‌بندی */}
        <div>
          <label className="font-semibold text-gray-700">دسته‌بندی</label>
          <input
            className="text-black w-full mt-2 p-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-yellow-500"
            type="text"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />
        </div>

        {/* ویژگی‌ها */}
        <div className="border border-yellow-400 rounded-xl p-5 bg-white">
          <h3 className="font-bold text-gray-800 mb-4">ویژگی‌ها</h3>

          {form.attributes.map((attr, index) => (
            <div key={index} className="flex gap-3 mb-3">
              <input
                className="text-black flex-1 p-2 border border-gray-300 rounded-lg"
                type="text"
                placeholder="نام ویژگی"
                value={attr.key}
                onChange={(e) => {
                  const updated = [...form.attributes];
                  updated[index].key = e.target.value;
                  setForm({ ...form, attributes: updated });
                }}
              />

              <input
                className="text-black flex-1 p-2 border border-gray-300 rounded-lg"
                type="text"
                placeholder="مقدار ویژگی"
                value={attr.value}
                onChange={(e) => {
                  const updated = [...form.attributes];
                  updated[index].value = e.target.value;
                  setForm({ ...form, attributes: updated });
                }}
              />

              <button
                type="button"
                onClick={() => removeAttribute(index)}
                className="bg-red-500 text-white px-3 rounded-lg hover:bg-red-600"
              >
                حذف
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={addAttribute}
            className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600"
          >
            افزودن ویژگی
          </button>
        </div>

        {/* تصاویر */}
        <div className="border border-yellow-400 rounded-xl p-5 bg-white">
          <h3 className="font-bold text-gray-800 mb-4">تصاویر محصول</h3>

          {/* تصویر اصلی */}
          <label className="font-semibold text-gray-700">تصویر اصلی (اجباری)</label>
          <input type="file" onChange={handleMainImage} className="mt-2" />

          {form.images.main && (
            <img
              src={form.images.main}
              className="w-48 h-48 object-cover rounded-xl border border-yellow-400 mt-3 shadow-md"
            />
          )}

          {/* گالری */}
          <label className="font-semibold text-gray-700 mt-6 block">
            گالری تصاویر (حداکثر ۴)
          </label>
          <input type="file" multiple onChange={handleGalleryImages} className="mt-2" />

          <div className="grid grid-cols-4 gap-3 mt-4">
            {form.images.gallery.map((img, index) => (
              <div key={index} className="relative">
                <img
                  src={img}
                  className="w-full h-24 object-cover rounded-xl border border-yellow-400 shadow"
                />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(index)}
                  className="absolute top-0 right-0 bg-red-600 text-white px-2 py-1 rounded-full shadow"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-red-600 font-semibold text-lg">{error}</p>
        )}

        <button
          className="bg-yellow-500 text-black py-3 rounded-xl font-bold text-lg hover:bg-yellow-600 transition"
        >
          ذخیره محصول
        </button>
      </form>

      {/* لیست محصولات */}
      <h2 className="text-2xl font-bold mt-16 mb-6 text-gray-900 border-b border-yellow-500 pb-2">
        لیست محصولات
      </h2>

      <div className="grid grid-cols-2 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="border border-yellow-300 bg-white/70 backdrop-blur-xl p-5 rounded-xl shadow-lg"
          >
            <h3 className="font-bold text-gray-900">{p.title}</h3>
            <p className="text-gray-700">{p.price} تومان</p>
            <p className="text-gray-700">دسته‌بندی: {p.category}</p>

            <Link
              href={`/products/${p._id || p._id}`}
              className="bg-blue-500 text-white px-3 py-2 mt-3 rounded-lg block text-center hover:bg-blue-600"
            >
              مشاهده محصول
            </Link>

            <Link
              href={`/admin/products/${p._id}`}
              className="bg-green-600 text-white px-3 py-2 mt-3 rounded-lg block text-center hover:bg-green-700"
            >
              ویرایش
            </Link>

            <button
              onClick={() => handleDelete(p._id)}
              className="bg-red-500 text-white px-3 py-2 mt-3 rounded-lg w-full hover:bg-red-600"
            >
              حذف
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}