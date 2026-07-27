import Product from "../../models/Product";
import { connectDB } from "../../lib/mongodb";

export default async function ProductPage({ params }) {
  await connectDB();

  // بررسی ایمن شناسه
  if (!params?.id || params.id === "undefined" || params.id === null) {
    return (
      <div className="p-10 text-red-600 text-xl font-bold">
        شناسهٔ محصول نامعتبر است
      </div>
    );
  }

  const product = await Product.findById(params.id);

  if (!product) {
    return (
      <div className="p-10 text-red-600 text-xl font-bold">
        محصول یافت نشد
      </div>
    );
  }

  return (
    <div className="p-10 bg-white min-h-screen">

      <h1 className="text-3xl font-bold mb-8 text-gray-900 tracking-tight border-b border-yellow-500 pb-3">
        {product.title}
      </h1>

      <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-xl p-10 rounded-xl border border-yellow-300 shadow-xl">

        <div className="mb-10">
          <h3 className="font-bold text-gray-800 mb-3">تصویر اصلی</h3>
          <img
            src={product.images.main}
            className="w-72 h-72 object-cover rounded-xl border border-yellow-400 shadow-lg"
          />
        </div>

        <p className="text-2xl font-bold text-gray-900 mb-6">
          {product.price.toLocaleString()} تومان
        </p>

        {product.description && (
          <p className="text-gray-700 leading-8 mb-8 text-lg">
            {product.description}
          </p>
        )}

        <p className="font-semibold text-gray-800 mb-10 text-lg">
          دسته‌بندی: <span className="text-yellow-600">{product.category}</span>
        </p>

        {product.attributes.length > 0 && (
          <div className="mb-10">
            <h3 className="font-bold text-gray-800 mb-4">ویژگی‌ها</h3>
            <ul className="list-disc pr-6 text-gray-700 leading-8 text-lg">
              {product.attributes.map((attr, index) => (
                <li key={index}>
                  <span className="font-semibold text-gray-900">{attr.key}:</span>{" "}
                  {attr.value}
                </li>
              ))}
            </ul>
          </div>
        )}

        {product.images.gallery.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-4">گالری تصاویر</h3>
            <div className="grid grid-cols-4 gap-4">
              {product.images.gallery.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  className="w-full h-28 object-cover rounded-xl border border-yellow-400 shadow-md"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}