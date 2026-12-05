import type { MetadataRoute } from "next";
import { SITE_CONFIG, TECHNICAL_GUIDES } from "@/lib/korelec-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-02T19:50:00Z");

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/servicios", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/compraventa", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/polizas-empresas",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    { path: "/cobertura", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/guias", priority: 0.85, changeFrequency: "weekly" as const },
    {
      path: "/garantias-y-politicas",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/aviso-de-privacidad",
      priority: 0.5,
      changeFrequency: "yearly" as const,
    },
  ];

  const municipalityRoutes = SITE_CONFIG.municipalitiesData.map((city) => ({
    path: `/cobertura/${city.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  const guideRoutes = TECHNICAL_GUIDES.map((guide) => ({
    path: `/guias/${guide.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...municipalityRoutes, ...guideRoutes].map(
    (route) => ({
      url: `${SITE_CONFIG.baseUrl}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })
  );
}
