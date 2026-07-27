"use client";

import { useState } from "react";

export default function ProductForm({ product }) {
  const [title, setTitle] = useState(product?.title || "");
  const [price, setPrice] = useState(product?.price || "");
  const [description, setDescription] = useState(product?.description || "");

  const isEdit = Boolean(product);

  async function handleSubmit(e) {
    e.preventDefault();

    const data = { title, price, description };

    if (isEdit) {
      await fetch(`/api/products/${product._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    }

    alert("انجام شد");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="عنوان"
      />

      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="قیمت"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="توضیحات"
      />

      <button type="submit">
        {isEdit ? "ویرایش محصول" : "افزودن محصول"}
      </button>
    </form>
  );
}