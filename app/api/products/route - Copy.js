import { NextResponse } from "next/server";
import { products } from "@/app/data/products";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const sort = searchParams.get("sort");
  const search = searchParams.get("search");

  let filtered = [...products];

  // فیلتر دسته
  if (category && category !== "همه") {
    filtered = filtered.filter((p) => p.category === category);
  }

  // جستجو
  if (search) {
    filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // مرتب‌سازی
  if (sort === "asc") {
    filtered.sort(
      (a, b) => parseInt(a.price.replace(/,/g, "")) - parseInt(b.price.replace(/,/g, ""))
    );
  } else if (sort === "desc") {
    filtered.sort(
      (a, b) => parseInt(b.price.replace(/,/g, "")) - parseInt(a.price.replace(/,/g, ""))
    );
  } else if (sort === "alpha") {
    filtered.sort((a, b) => a.title.localeCompare(b.title, "fa"));
  }

  return NextResponse.json(filtered);
}