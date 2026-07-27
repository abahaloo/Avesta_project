import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String, required: true },

  attributes: [
    {
      key: String,
      value: String
    }
  ],

  images: {
    main: { type: String, required: true },   // تصویر اصلی اجباری
    gallery: [String]                         // تا ۴ تصویر اختیاری
  }
});

export default mongoose.models.Product || mongoose.model("Product", productSchema);