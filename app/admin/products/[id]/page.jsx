"use client";

import { useState, useEffect } from "react";

export default function EditProduct({ params }) {
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      const res = await fetch(`/api/products/${params.id}`);
      const data = await res.json();
      setForm(data);
    }
    loadProduct();
  }, [params.id]);

  if (!form) return <p className="p-6 text-gray-600">در حال بارگذاری...</p>;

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
      const res = await fetch(`/api/products/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error();

      alert("محصول با موفقیت ویرایش شد");
    } catch {
      setError("خطا در ذخیره تغییرات");
    }
  }

  return (
    <div className="p-10 bg-white min-h-screen">

      {/* عنوان صفحه */}
      <h1 className="text-3xl font-bold mb-8 text-gray-900 tracking-tight border-b border-yellow-500 pb-3">
        ویرایش محصول — AVESTA
      </h1>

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
          />
        </div>

        {/* توضیحات */}
        <div>
          <label className="font-semibold text-gray-700">توضیحات</label>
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
            onChange={(e) => setForm({...form, category: e.target.value })}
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
          <label className="font-semibold text-gray-700">تصویر اصلی</label>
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
          ذخیره تغییرات
        </button>
      </form>
    </div>
  );
}