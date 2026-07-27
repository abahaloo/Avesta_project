import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb.js";
import Product from "../../../models/Product.js";

export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const newProduct = await Product.create(data);
  return NextResponse.json(newProduct);
}