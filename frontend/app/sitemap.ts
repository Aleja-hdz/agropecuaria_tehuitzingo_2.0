import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.agropecuariatehuitzingo.com";
  const now = new Date();

  return [
    { url: baseUrl, lastModified: now, priority: 1 },
    { url: `${baseUrl}/productos`, lastModified: now, priority: 0.9 },
    { url: `${baseUrl}/categorias`, lastModified: now, priority: 0.8 },
    { url: `${baseUrl}/marcas`, lastModified: now, priority: 0.8 },
    { url: `${baseUrl}/servicios`, lastModified: now, priority: 0.7 },
    { url: `${baseUrl}/contacto`, lastModified: now, priority: 0.7 },
  ];
}