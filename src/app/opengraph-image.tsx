import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/config/site";

export const dynamic = "force-static";
export const alt = `${site.name}, ${site.dealer} in Mumbai`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/coolex-logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 72, background: "linear-gradient(115deg, #0a1b38 35%, #153969 100%)", color: "white",
        }}
      >
        <img src={logoSrc} width={560} height={130} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#47c7f3", fontWeight: 600 }}>{site.dealer} · Mumbai · Since 2009</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 28, color: "rgba(255,255,255,.75)" }}>
            Installation · AMC · Repairs · Upgrades · VRV, cassette, ductable & AHU systems
          </div>
        </div>
      </div>
    ),
    size,
  );
}
