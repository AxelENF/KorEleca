import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KorElec. — Reparación de Pantallas, Audio y Electrónica",
    short_name: "KorElec.",
    description:
      "Laboratorio técnico de pantallas Smart TV, audio profesional, compraventa garantizada y pólizas B2B en Tecamachalco, Puebla.",
    start_url: "/",
    display: "standalone",
    background_color: "#040914",
    theme_color: "#081B4B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
