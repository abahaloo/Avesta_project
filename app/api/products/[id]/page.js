import mongoose from "mongoose";

export default async function ProductPage({ params }) {
  if (!mongoose.Types.ObjectId.isValid(params.id)) {
    return <div>شناسه محصول نامعتبر است</div>;
  }

  const product = await Product.findById(params.id);
  if (!product) {
    return <div>محصول یافت نشد</div>;
  }

  return <div>{product.title}</div>;
}

import { connectDB } from "../../lib/mongodb";
import Product from "../../models/Product";

export async function GET(req, { params }) {
  await connectDB();
  const product = await Product.findById(params.id);
  return Response.json(product);
}

export async function PUT(req, { params }) {
  await connectDB();
  const body = await req.json();

  const updated = await Product.findByIdAndUpdate(params.id, body, {
    new: true
  });

  return Response.json(updated);
}