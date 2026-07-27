// Product form

"use client";

import { useState } from "react";

export default function ProductForm({ product }) {
  const [title, setTitle] = useState(product?.title || "");
  const [price, setPrice] = useState(product?.price || "");
  const [description, setDescription] = useState(product?.description || "");
  const [story, setStory] = useState(product?.story || "");

  const [mainImage, setMainImage] = useState(product?.mainImage || "");
  const [images, setImages] = useState(product?.images || []);

  const [attributes, setAttributes] = useState(product?.attributes || []);

  const isEdit = Boolean(product);

  function addAttribute() {
    setAttributes([
      ...attributes,
      { name: "", value: "", type: "string", visibleToUser: true },
    ]);
  }

  function updateAttribute(index, field, value) {
    const updated = [...attributes];
    updated[index][field] = value;
    setAttributes(updated);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const data = {
      title,
      price,
      description,
      story,
      mainImage,
      images,
      attributes,
    };

    const url = isEdit
      ? `/api/products/${product._id}`
      : `/api/products`;

    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      alert("خطا در ذخیره‌سازی");
      return;
    }

    alert("عملیات با موفقیت انجام شد");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>مشخصات اصلی</h3>

      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="عنوان" />
      <input value={price} onChange={e => setPrice(e.target.value)} placeholder="قیمت" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="توضیحات" />

      <h3>داستان محصول</h3>
      <textarea value={story} onChange={e => setStory(e.target.value)} placeholder="داستان محصول" />

      <h3>تصاویر</h3>
      <input value={mainImage} onChange={e => setMainImage(e.target.value)} placeholder="تصویر اصلی (اجباری)" />

      {images.map((img, i) => (
        <input
          key={i}
          value={img}
          onChange={e => {
            const updated = [...images];
            updated[i] = e.target.value;
            setImages(updated);
          }}
          placeholder={`تصویر اضافی ${i + 1}`}
        />
      ))}

      {images.length < 5 && (
        <button type="button" onClick={() => setImages([...images, ""])}>افزودن تصویر</button>
      )}

      <h3>ویژگی‌ها</h3>

      {attributes.map((attr, i) => (
        <div key={i}>
          <input
            value={attr.name}
            onChange={e => updateAttribute(i, "name", e.target.value)}
            placeholder="نام ویژگی"
          />

          <input
            value={attr.value}
            onChange={e => updateAttribute(i, "value", e.target.value)}
            placeholder="مقدار ویژگی"
          />

          <select
            value={attr.type}
            onChange={e => updateAttribute(i, "type", e.target.value)}
          >
            <option value="string">رشته</option>
            <option value="number">عدد</option>
            <option value="date">تاریخ</option>
            <option value="boolean">بولین</option>
          </select>

          <label>
            قابل مشاهده برای کاربر؟
            <input
              type="checkbox"
              checked={attr.visibleToUser}
              onChange={e => updateAttribute(i, "visibleToUser", e.target.checked)}
            />
          </label>
        </div>
      ))}

      <button type="button" onClick={addAttribute}>افزودن ویژگی جدید</button>

      <button type="submit">
        {isEdit ? "ویرایش محصول" : "افزودن محصول"}
      </button>
    </form>
  );
}