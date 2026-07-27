export async function GET() {
  const items = [
    {
      id: 1,
      title: "محصول ۱",
      link: "https://avesta.ir/products/1",
      description: "جزئیات محصول ۱",
      pubDate: new Date().toUTCString(),
    },
    {
      id: 2,
      title: "محصول ۲",
      link: "https://avesta.ir/products/2",
      description: "جزئیات محصول ۲",
      pubDate: new Date().toUTCString(),
    },
  ];

  // 🔥 مهم: هیچ فاصله یا خط خالی قبل از <?xml نباید باشد
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/rss-style.xsl"?>
<rss version="2.0">
  <channel>
    <title>AVESTA RSS Feed</title>
    <link>https://avesta.ir</link>
    <description>آخرین محصولات AVESTA</description>
    ${items
      .map(
        (item) => `
      <item>
        <title>${item.title}</title>
        <link>${item.link}</link>
        <description>${item.description}</description>
        <pubDate>${item.pubDate}</pubDate>
      </item>
    `
      )
      .join("")}
  </channel>
</rss>`; // ← این backtick پایانی بسیار مهم است

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}