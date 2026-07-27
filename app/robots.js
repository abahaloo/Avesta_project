export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/admin",
      },
    ],
    sitemap: "https://avesta.ir/sitemap.xml",
    host: "https://avesta.ir",
  };
}