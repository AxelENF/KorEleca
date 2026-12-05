import type { Metadata } from "next";
import { FileText, Lock, Mail, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SubpageHero } from "@/components/SubpageHero";
import { SITE_CONFIG } from "@/lib/korelec-data";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description:
    "Aviso de Privacidad Integral de KorElec. con respaldo de SnapGad Technology conforme a la LFPDPPP en México para recepción, seguimiento fotográfico y facturación B2B.",
  alternates: { canonical: "/aviso-de-privacidad" },
};

export default function AvisoDePrivacidadPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Aviso de Privacidad", path: "/aviso-de-privacidad" },
  ]);

  return (
    <PageShell
      ctaTitle="¿Dudas sobre cómo resguardamos tus datos o equipo?"
      ctaSubtitle="Nuestro proceso de folio y 3 fotos de ingreso está diseñado para brindarte máxima seguridad y transparencia."
      ctaWhatsapp="Hola KorElec., tengo una consulta sobre su Aviso de Privacidad o manejo de datos."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SubpageHero
        breadcrumb="Aviso de Privacidad"
        badge="Cumplimiento LFPDPPP · México"
        titleBold="Aviso de Privacidad"
        titleLight="Integral de KorElec."
        description="En cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), informamos cómo recabamos, usamos y protegemos tu información."
        ctaText="Contactar Recepción"
        whatsappMessage="Hola KorElec., quiero realizar una consulta relacionada con mis datos personales o folio."
      />

      <section className="bg-[#F4F7FC] py-16 text-[#0A1024] sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2823BC] text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1024]">
                1. Identidad y Domicilio del Responsable
              </h2>
            </div>
            <p className="mt-4 text-sm font-normal leading-relaxed text-slate-600">
              <strong className="font-semibold text-[#0A1024]">
                {SITE_CONFIG.brandName}
              </strong>{" "}
              (con respaldo operativo y tecnológico de{" "}
              <strong className="font-semibold text-[#0A1024]">
                {SITE_CONFIG.parentBrand}
              </strong>
              ), con domicilio en{" "}
              <strong className="font-semibold text-[#0A1024]">
                {SITE_CONFIG.address}
              </strong>
              , es responsable del tratamiento, resguardo y confidencialidad de
              los datos personales que nos proporcionas al solicitar cotizaciones
              por WhatsApp, ingresar un equipo o contratar pólizas comerciales.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2823BC] text-white">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1024]">
                2. Datos Personales que Recabamos y Evidencia Técnica
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm font-normal leading-relaxed text-slate-600">
              <li>
                • <strong className="font-semibold text-[#0A1024]">Contacto e identificación:</strong>{" "}
                nombre completo, número de WhatsApp y municipio o localidad de
                procedencia cuando solicitas cita, seguimiento de folio o
                garantía.
              </li>
              <li>
                • <strong className="font-semibold text-[#0A1024]">Registro físico del equipo:</strong>{" "}
                marca, modelo, número de serie y{" "}
                <strong className="font-semibold text-[#0A1024]">
                  3 fotografías del equipo al ingreso
                </strong>{" "}
                vinculadas a tu folio único de servicio.
              </li>
              <li>
                • <strong className="font-semibold text-[#0A1024]">Datos fiscales (clientes B2B):</strong>{" "}
                razón social, RFC, régimen fiscal, código postal y correo
                electrónico para la emisión de Comprobantes Fiscales Digitales
                (CFDI).
              </li>
              <li>
                •{" "}
                <strong className="font-semibold text-[#0A1024]">
                  Sin acceso a información privada de cómputo:
                </strong>{" "}
                en mantenimiento de PCs de escritorio o redes no exploramos ni
                respaldamos archivos personales ajenos a la falla sin tu
                autorización expresa.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2823BC] text-white">
                <Lock className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1024]">
                3. Finalidades del Tratamiento
              </h2>
            </div>
            <p className="mt-4 text-sm font-normal leading-relaxed text-slate-600">
              Tus datos se utilizan estrictamente para emitir tu folio de
              recepción, enviarte diagnóstico y presupuesto por WhatsApp,
              coordinar recepción y entrega en mostrador, hacer válida tu garantía
              por escrito y emitir factura cuando sea requerida.{" "}
              <strong className="font-semibold text-[#0A1024]">
                No vendemos, rentamos ni cedemos tus datos a terceros con fines
                publicitarios.
              </strong>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2823BC] text-white">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1024]">
                4. Derechos ARCO y Contacto de Privacidad
              </h2>
            </div>
            <p className="mt-4 text-sm font-normal leading-relaxed text-slate-600">
              Tienes derecho a{" "}
              <strong className="font-semibold text-[#0A1024]">
                Acceder, Rectificar, Cancelar u Oponerte (Derechos ARCO)
              </strong>{" "}
              al tratamiento de tus datos enviando un correo a{" "}
              <strong className="font-semibold text-[#2823BC]">
                {SITE_CONFIG.email}
              </strong>{" "}
              o acudiendo a recepción en{" "}
              <strong className="font-semibold text-[#0A1024]">
                {SITE_CONFIG.shortLocation}
              </strong>
              . Última actualización: diciembre de 2026.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
