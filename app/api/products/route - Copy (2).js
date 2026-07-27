import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import Product from "../../models/Product";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const sort = searchParams.get("sort");
  const search = searchParams.get("search");

  let query = {};

  // فیلتر دسته
  if (category && category !== "همه") {
    query.category = category;
  }

  // جستجو
  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  let products = await Product.find(query);

  // مرتب‌سازی
  if (sort === "asc") {
    products = products.sort((a, b) => a.price - b.price);
  } else if (sort === "desc") {
    products = products.sort((a, b) => b.price - a.price);
  } else if (sort === "alpha") {
    products = products.sort((a, b) => a.title.localeCompare(b.title, "fa"));
  }

  return NextResponse.json(products);
}