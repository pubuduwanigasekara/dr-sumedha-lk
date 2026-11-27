import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/content/profile";

export const alt = `${profile.identity.shortName}, Principal of Sirimavo Bandaranaike Vidyalaya, Colombo`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = profile.site.accent === "teal" ? "#1F5E5B" : "#7A1F2B";

// Read synchronously at module load so the image is prerendered at build time.
const src = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "src/assets/og-crop.jpg")).toString("base64")}`;

export default function Image() {
  const { identity } = profile;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FAF8F4", color: "#1C1C1E" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 64px 0 80px" }}>
          <div style={{ display: "flex", width: 64, height: 6, background: ACCENT, marginBottom: 36 }} />
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }}>{identity.shortName}</div>
          <div style={{ fontSize: 32, marginTop: 24, color: "#3A3A3E", lineHeight: 1.3 }}>
            Principal, Sirimavo Bandaranaike Vidyalaya
          </div>
          <div style={{ fontSize: 26, marginTop: 10, color: "#5F5F64" }}>
            SLEAS Class I · Education leader · Researcher
          </div>
          <div style={{ fontSize: 30, marginTop: 40, color: ACCENT, fontStyle: "italic" }}>{identity.taglines.default}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", paddingRight: 64 }}>
          <img src={src} width={400} height={496} alt="" style={{ borderRadius: 24, objectFit: "cover" }} />
        </div>
      </div>
    ),
    size,
  );
}
