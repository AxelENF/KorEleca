import { SITE_CONFIG } from "@/lib/korelec-data";

export interface BreadcrumbItemInput {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItemInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http")
        ? item.path
        : `${SITE_CONFIG.baseUrl}${item.path}`,
    })),
  };
}
