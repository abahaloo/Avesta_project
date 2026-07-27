export async function generateMetadata({ searchParams }) {
  const query = searchParams.q || "";

  return {
    title: `AVESTA — جستجو برای "${query}"`,
    description: `نتایج جستجو برای "${query}" در پلتفرم لوکس AVESTA.`,
    openGraph: {
      title: `AVESTA — جستجو برای "${query}"`,
      description: `نتایج جستجو برای "${query}" در AVESTA.`,
      url: `https://avesta.ir/search?q=${query}`,
      images: [
        {
          url: "https://avesta.ir/og/search.jpg",
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: `https://avesta.ir/search?q=${query}`,
    },
  };
}

export default function SearchPage({ searchParams }) {
  const query = searchParams.q || "";

  return (
    <html lang="fa">
      <head>
        {/* 🔥 Structured Data مخصوص Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SearchResultsPage",
              name: `نتایج جستجو برای "${query}"`,
              url: `https://avesta.ir/search?q=${query}`,
              query: query,
              mainEntity: {
                "@type": "ItemList",
                itemListOrder: "Relevance",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "نتیجه ۱",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "نتیجه ۲",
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
            نتایج جستجو برای: {query}
          </h1>
        </div>
      </body>
    </html>
  );
}