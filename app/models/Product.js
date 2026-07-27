import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  category: String,
  attributes: Array,
  images: {
    main: String,
    gallery: [String],
  },
});

export default mongoose.models.Product || mongoose.model("Product", productSchema);