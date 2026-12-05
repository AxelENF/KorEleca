import { ImageResponse } from "next/og";

export const alt =
  "KorElec. — Reparación de Pantallas, Audio y Electrónica en Tecamachalco, Puebla";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "58px 68px",
          background:
            "linear-gradient(135deg, #302C9B 0%, #2823BC 52%, #13115C 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="78"
              height="50"
              viewBox="0 0 250 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <polygon points="34,18 66,18 42,144 10,144" fill="#FFFFFF" />
              <polygon
                points="118,18 156,18 85,81 122,144 86,144 54,88 59,72"
                fill="#FFFFFF"
              />
              <polygon points="172,18 246,18 239,44 148,44" fill="#7DD3FC" />
              <polygon points="112,68 222,68 215,94 104,94" fill="#38BDF8" />
              <polygon points="138,118 228,118 221,144 146,144" fill="#BAE6FD" />
            </svg>
            <div
              style={{
                display: "flex",
                fontSize: "44px",
                fontWeight: 800,
                fontStyle: "italic",
                letterSpacing: "-0.04em",
                color: "#FFFFFF",
              }}
            >
              KorElec.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(186, 230, 253, 0.45)",
              backgroundColor: "rgba(15, 23, 42, 0.35)",
              fontSize: "19px",
              color: "#E0F2FE",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#38BDF8",
              }}
            />
            <span>Tecamachalco frente al CIS · +28 Años</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "66px",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ fontWeight: 800, color: "#FFFFFF" }}>
              Revivimos tu pantalla.
            </span>
            <span style={{ fontWeight: 300, color: "#BAE6FD" }}>
              Equipamos tu negocio.
            </span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#E2E8F0",
              maxWidth: "880px",
            }}
          >
            Diagnóstico abonable, 3 fotografías al ingreso, garantía por escrito
            de 30 a 90 días y respaldo tecnológico SnapGad Technology.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.22)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {[
              "Smart TV · 4K · LED",
              "Audio Pro",
              "Compraventa",
              "Pólizas B2B",
            ].map((pill) => (
              <div
                key={pill}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(255, 255, 255, 0.14)",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  color: "#FFFFFF",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                {pill}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontWeight: 700,
              color: "#7DD3FC",
            }}
          >
            12 Municipios · korelec.mx
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
