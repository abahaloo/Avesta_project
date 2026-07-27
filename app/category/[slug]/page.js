export async function generateMetadata({ params }) {
  const { slug } = params;

  return {
    title: `AVESTA — دسته‌بندی ${slug}`,
    description: `مشاهده محصولات دسته‌بندی ${slug} در پلتفرم لوکس AVESTA.`,
    openGraph: {
      title: `AVESTA — دسته‌بندی ${slug}`,
      description: `محصولات دسته‌بندی ${slug} در AVESTA.`,
      url: `https://avesta.ir/category/${slug}`,
      images: [
        {
          url: `https://avesta.ir/og/category/${slug}.jpg`,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: `https://avesta.ir/category/${slug}`,
    },
  };
}

export default function CategoryPage({ params }) {
  const { slug } = params;

  return (
    <html lang="fa">
      <head>
        {/* 🔥 Structured Data مخصوص Category */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: `دسته‌بندی ${slug}`,
              url: `https://avesta.ir/category/${slug}`,
              description: `محصولات دسته‌بندی ${slug} در AVESTA.`,
              mainEntity: {
                "@type": "ItemList",
                itemListOrder: "Ascending",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "محصول ۱",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "محصول ۲",
                  },
                ],
              },
            }),
          }}
        />
      </head>

      <body>
        <div className="p-10 text-center">
          <h1 className="text-4xl font-bold text-[#d4af37]">
            دسته‌بندی: {slug}
          </h1>
        </div>
      </body>
    </html>
  );
}