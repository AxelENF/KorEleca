import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { FAQS, getActiveSameAs, SERVICES, SITE_CONFIG } from "@/lib/korelec-data";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: {
    default:
      "KorElec. — Reparación de Pantallas, Audio y Electrónica en Tecamachalco, Puebla",
    template: "%s | KorElec. Tecamachalco",
  },
  description:
    "Laboratorio técnico especializado en reparación de pantallas Smart TV, LED y 4K, audio profesional, compraventa de TVs y PCs de escritorio garantizadas y pólizas para hoteles y escuelas frente al CIS en Tecamachalco, Acatzingo, Tlacotepec, Quecholac, Palmar de Bravo y 12 municipios de Puebla.",
  keywords: [
    "KorElec Tecamachalco",
    "reparación de pantallas Tecamachalco",
    "reparación de televisores Tecamachalco Puebla",
    "taller de electrónica frente al CIS Tecamachalco",
    "cambio de tiras LED Smart TV Tecamachalco",
    "compraventa de pantallas descompuestas Tecamachalco",
    "reparación de audio profesional sonideros Puebla",
    "pólizas de mantenimiento pantallas hoteles escuelas",
    "reparación de pantallas Acatzingo Tlacotepec Quecholac Palmar de Bravo Huixcolotla",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "KorElec. — Reparación de Pantallas, Audio y Electrónica",
    description:
      "Diagnóstico formal abonable, 3 fotografías de ingreso, garantía por escrito de 30 a 90 días y atención regional para 12 municipios frente al CIS en Tecamachalco, Puebla.",
    url: SITE_CONFIG.baseUrl,
    siteName: "KorElec.",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KorElec. — Reparación de Pantallas, Audio y Electrónica en Tecamachalco",
    description:
      "Diagnóstico formal abonable, 3 fotografías de ingreso, garantía por escrito de 30 a 90 días y cobertura en 12 municipios de Puebla.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const sameAsLinks = getActiveSameAs();

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ElectronicsRepair",
      "@id": `${SITE_CONFIG.baseUrl}/#business`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.baseUrl,
      image: `${SITE_CONFIG.baseUrl}/opengraph-image`,
      logo: `${SITE_CONFIG.baseUrl}/images/korelec-logo.svg`,
      ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
      description:
        "Centro técnico especializado en reparación de pantallas Smart TV, LED y 4K a nivel componente, audio doméstico y profesional, compraventa de pantallas y PCs de escritorio con garantía, redes comerciales certificadas y pólizas de mantenimiento en Tecamachalco y 12 municipios de Puebla.",
      telephone: SITE_CONFIG.displayPhone,
      email: SITE_CONFIG.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. 7 Oriente (frente al CIS), Col. La Villita",
        addressLocality: "Tecamachalco",
        addressRegion: "Puebla",
        postalCode: "75480",
        addressCountry: "MX",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE_CONFIG.coordinates.lat,
        longitude: SITE_CONFIG.coordinates.lng,
      },
      areaServed: SITE_CONFIG.municipalitiesData.map((m) => ({
        "@type": "City",
        name: `${m.name}, Puebla`,
        address: {
          "@type": "PostalAddress",
          addressLocality: m.name,
          addressRegion: "Puebla",
          addressCountry: "MX",
        },
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Catálogo de Servicios y Soluciones KorElec.",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            url: `${SITE_CONFIG.baseUrl}${service.href}`,
          },
        })),
      },
      ...(SITE_CONFIG.googleReviews.ratingValue &&
      SITE_CONFIG.googleReviews.reviewCount
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: SITE_CONFIG.googleReviews.ratingValue,
              reviewCount: SITE_CONFIG.googleReviews.reviewCount,
            },
          }
        : {}),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "10:00",
          closes: "16:00",
        },
      ],
      parentOrganization: {
        "@type": "Organization",
        name: SITE_CONFIG.parentBrand,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={`${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#0A1024] selection:bg-[#2823BC] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
        {children}
      </body>
    </html>
  );
}
