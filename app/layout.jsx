import "./globals.css";

export const metadata = {
  title: "AVESTA — پلتفرم لوکس سوغات ایرانی",
  description:
    "AVESTA پلتفرم لوکس مدیریت سوغات، بسته‌بندی طلایی، کیفیت ممتاز و تجربه خرید سطح بالا برای محصولات ایرانی.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa">
      <head>
        {/* 🔥 Structured Data (JSON-LD) — محل صحیح */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "AVESTA",
              url: "https://avesta.ir",
              logo: "https://avesta.ir/og/avesta-logo.png",
              description:
                "پلتفرم لوکس سوغات ایرانی با بسته‌بندی طلایی و کیفیت ممتاز.",
              sameAs: [
                "https://instagram.com/avesta",
                "https://twitter.com/avesta",
              ],
            }),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}