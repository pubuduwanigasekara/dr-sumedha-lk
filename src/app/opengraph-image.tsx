import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/content/profile";

export const alt = `${profile.identity.shortName}, Principal of Sirimavo Bandaranaike Vidyalaya, Colombo`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// EN2H palette
const INK = "#1B1B1E";
const MUTED = "#565B61";
const ACCENT = "#6D4AE0";
const LIGHT_PURPLE = "#F5EDFF";
const ACCENT_INK = "#3A1F94";

// Read synchronously at module load so the image is prerendered at build time.
const src = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "src/assets/og-crop.jpg")).toString("base64")}`;

export default function Image() {
  const { identity } = profile;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFFFF", color: INK }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 64px 0 80px" }}>
          <div style={{ display: "flex", alignSelf: "flex-start", background: LIGHT_PURPLE, color: ACCENT_INK, fontSize: 22, padding: "8px 18px", borderRadius: 999, marginBottom: 32 }}>
            SLEAS Class I · Colombo, Sri Lanka
          </div>
          <div style={{ fontSize: 68, fontWeight: 400, lineHeight: 1.05, letterSpacing: -2 }}>{identity.shortName}</div>
          <div style={{ fontSize: 32, marginTop: 24, color: INK, lineHeight: 1.3 }}>
            Principal, Sirimavo Bandaranaike Vidyalaya
          </div>
          <div style={{ fontSize: 26, marginTop: 10, color: MUTED }}>Education leader · Researcher · Teacher trainer</div>
          <div style={{ fontSize: 30, marginTop: 40, color: INK, fontWeight: 600, borderLeft: `4px solid ${ACCENT}`, paddingLeft: 18 }}>{identity.taglines.default}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", paddingRight: 64 }}>
          <img src={src} width={400} height={496} alt="" style={{ borderRadius: 16, objectFit: "cover", border: "1px solid #ECECEE" }} />
        </div>
      </div>
    ),
    size,
  );
}
