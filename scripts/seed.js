import { connectDB } from "./app/lib/mongodb.js";
import Product from "./app/models/Product.js";

const products = [
  { title: "محصول ۱", description: "توضیحات محصول ۱", price: 1200000, category: "لباس" },
  { title: "محصول ۲", description: "توضیحات محصول ۲", price: 850000, category: "لباس" },
  { title: "محصول ۳", description: "توضیحات محصول ۳", price: 2400000, category: "کیف" },
];

async function seed() {
  await connectDB();
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("✅ داده‌ها با موفقیت در MongoDB ذخیره شدند");
  process.exit();
}

seed();