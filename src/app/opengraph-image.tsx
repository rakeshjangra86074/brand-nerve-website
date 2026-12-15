import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Brands Nerve — Creative Digital Growth Agency";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F0E0C",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(212,175,55,0.28), transparent 52%), radial-gradient(circle at 14% 88%, rgba(212,175,55,0.14), transparent 45%)",
          padding: "64px 72px",
          color: "#FAF8F4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#D4AF37",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "9999px",
              backgroundColor: "#D4AF37",
            }}
          />
          <span>BRANDS NERVE · CREATIVE DIGITAL GROWTH AGENCY</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              maxWidth: "960px",
            }}
          >
            Make your brand{" "}
            <span style={{ color: "#D4AF37" }}>impossible to overlook.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "#D6D1C4",
              maxWidth: "900px",
            }}
          >
            Website Design · SEO & GEO · Social Media · Content · Graphic Design · Video Editing · AI Videos
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(212,175,55,0.28)",
            paddingTop: "24px",
            fontSize: 22,
            color: "#B5AFA0",
          }}
        >
          <span>Gurugram, India · Serving Worldwide</span>
          <span style={{ color: "#D4AF37", fontWeight: 700 }}>
            brandsnerve.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
