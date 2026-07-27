export default async function sitemap() {
  // اگر API داری، اینجا محصولات را بگیر
  // const products = await fetchProducts();

  const staticRoutes = [
    "",
    "/products",
    "/about",
    "/contact",
  ];

  const productRoutes = [
    "/products/1",
    "/products/2",
    "/products/3",
  ];

  const categoryRoutes = [
    "/category/dry-fruits",
    "/category/saffron",
    "/category/pistachio",
  ];

  const allRoutes = [
    ...staticRoutes,
    ...productRoutes,
    ...categoryRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `https://avesta.ir${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}