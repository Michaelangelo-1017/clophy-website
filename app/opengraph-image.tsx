import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `Portrait of ${siteConfig.siteName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const file = await readFile(
    path.join(process.cwd(), "public", siteConfig.portrait),
  );
  const src = `data:image/jpeg;base64,${file.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#fff",
          color: "#141416",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 570,
            padding: "0 40px 0 64px",
          }}
        >
          <div style={{ fontSize: 26, color: "#6B6B72", marginBottom: 28 }}>
            {siteConfig.siteName}
          </div>
          <div style={{ fontSize: 66, lineHeight: 1.06, letterSpacing: -2 }}>
            Host. Founder.
          </div>
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.06,
              letterSpacing: -2,
              color: "#B8801C",
            }}
          >
            Community Builder.
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={630} height={630} />
      </div>
    ),
    size,
  );
}
