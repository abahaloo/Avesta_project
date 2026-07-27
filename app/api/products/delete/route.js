import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb.js";
import Product from "../../../models/Product.js";

export async function DELETE(req) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  await Product.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted successfully" });
}