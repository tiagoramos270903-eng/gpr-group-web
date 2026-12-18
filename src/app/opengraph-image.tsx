export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt = "GPR Group · Construimos oportunidades. Impulsamos empresas.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(135deg,#17191d 0%,#0c0d0f 60%)", padding: 80, color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 44 }}>
          <svg width="56" height="44" viewBox="0 0 30 24"><path d="M10 0h6.5L7 24H0.5z" fill="#fff" /><path d="M22.5 0H29l-9.5 24H13z" fill="#bfc3c9" /></svg>
          <span style={{ fontWeight: 800 }}>GPR</span><span style={{ fontWeight: 400, marginLeft: -8 }}>GROUP</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#bfc3c9" }}>GPR GROUP | PARAGUAY</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, marginTop: 18, letterSpacing: -2 }}>Construimos oportunidades.</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Impulsamos empresas.</div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 26, color: "#bfc3c9" }}>
          <span><span style={{ color: "#2f8f4e" }}>// </span>Servi Plus</span>
          <span><span style={{ color: "#7b6cf6" }}>// </span>Webnex</span>
        </div>
      </div>
    ),
    size,
  );
}
