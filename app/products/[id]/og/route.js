import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(req, { params }) {
  const { id } = params;

  // دادهٔ نمونه — آمادهٔ اتصال به API واقعی
  const product = {
    id,
    title: `محصول ${id}`,
    price: "2,450,000 تومان",
    image: `https://avesta.ir/images/products/${id}.jpg`, // مسیر تصویر محصول
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "#fdfcf9",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "60px",
          fontFamily: "Vazirmatn",
        }}
      >
        {/* 🖼 تصویر محصول */}
        <div
          style={{
            width: "480px",
            height: "480px",
            overflow: "hidden",
            borderRadius: "20px",
            border: "3px solid #d4af37",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* 🔱 اطلاعات برند و محصول */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "600px",
          }}
        >
          {/* Brand Signature */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: "#d4af37",
                borderRadius: "50%",
              }}
            ></div>

            <div
              style={{
                fontSize: "48px",
                fontWeight: "700",
                color: "#d4af37",
              }}
            >
              AVESTA
            </div>
          </div>

          <div
            style={{
              height: "3px",
              background: "linear-gradient(to left, #d4af37, transparent)",
              marginTop: "20px",
              marginBottom: "40px",
            }}
          ></div>

          {/* Product Title */}
          <div
            style={{
              fontSize: "60px",
              fontWeight: "700",
              color: "#333",
              marginBottom: "20px",
            }}
          >
            {product.title}
          </div>