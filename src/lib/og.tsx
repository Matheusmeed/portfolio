import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { housePath, markerPath, ticksPath, turntable } from "./house";

export const ogSize = { width: 1200, height: 630 };

const FRAME = 14;

async function loadFonts() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [sans, mono] = await Promise.all([
    readFile(join(dir, "Geist-SemiBold.ttf")),
    readFile(join(dir, "GeistMono-Regular.ttf")),
  ]);
  return [
    { name: "Geist", data: sans, weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

type OgImageOptions = {
  eyebrow: string;
  title: string;
  footer: string;
  /** Green "available" dot instead of the accent dot. */
  available?: boolean;
  /** A screenshot from public/, shown on the right in place of the wireframe house. */
  image?: { src: string; width: number; height: number };
};

const mimeTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

async function loadImage(src: string) {
  const data = await readFile(join(process.cwd(), "public", src));
  const extension = src.split(".").pop()?.toLowerCase() ?? "";
  return `data:${mimeTypes[extension] ?? "image/png"};base64,${data.toString("base64")}`;
}

/**
 * Social preview in the site's style: headline on the left and, on the right,
 * the case screenshot when there is one, otherwise the wireframe house.
 */
export async function renderOgImage({
  eyebrow,
  title,
  footer,
  available = false,
  image,
}: OgImageOptions) {
  const table = turntable();
  const screenshot = image ? await loadImage(image.src) : undefined;
  // The screenshot bleeds off the right edge, like a window peeking into the card.
  const shotWidth = 640;
  const shotHeight = image ? Math.round((shotWidth * image.height) / image.width) : 0;
  const titleSize = screenshot ? (title.length > 34 ? 52 : 60) : title.length > 34 ? 66 : 78;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 72,
        backgroundColor: "#0D0F12",
        backgroundImage:
          "linear-gradient(#14171C 1px, transparent 1px), linear-gradient(90deg, #14171C 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        color: "#ECEEF1",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Geist Mono",
            fontSize: 22,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#8A9099",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: screenshot ? 500 : 720,
            fontSize: titleSize,
            lineHeight: 1.04,
            letterSpacing: -2.5,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "#A0A6AF" }}>
          <div
            style={{
              width: 12,
              height: 12,
              marginRight: 14,
              borderRadius: 999,
              backgroundColor: available ? "#3DDC97" : "#FF7A3D",
            }}
          />
          {footer}
        </div>
      </div>
      {screenshot ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginLeft: 48,
            marginRight: -144,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
          <img
            src={screenshot}
            alt=""
            width={shotWidth}
            height={shotHeight}
            style={{ borderRadius: 16, border: "1px solid #232830" }}
          />
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", width: 340 }}>
          <svg width="340" height="264" viewBox="0 0 360 280">
            <ellipse
              cx={table.cx}
              cy={table.cy}
              rx={table.rx}
              ry={table.ry}
              fill="#0D0F12"
              stroke="#232830"
            />
            <path d={ticksPath()} fill="none" stroke="#3A404A" />
            <path
              d={markerPath(FRAME)}
              fill="none"
              stroke="#FF7A3D"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <path
              d={housePath(FRAME)}
              fill="none"
              stroke="#ECEEF1"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>,
    { ...ogSize, fonts: await loadFonts() },
  );
}
