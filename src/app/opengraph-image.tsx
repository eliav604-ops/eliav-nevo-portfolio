import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

export const alt = profile.og.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens (mirrors globals.css)
const C = {
  bg: "#F6F1E7",
  card: "#FFFCF6",
  line: "#E5DDCE",
  ink: "#161C2A",
  muted: "#54565F",
  accent: "#1D4E89",
  accentSoft: "#E5ECF4",
  spark: "#C0603A",
};

const fontDir = (pkg: string) =>
  join(process.cwd(), "node_modules", "@fontsource", pkg, "files");

const [inter400, inter600, mono500] = await Promise.all([
  readFile(join(fontDir("inter"), "inter-latin-400-normal.woff")),
  readFile(join(fontDir("inter"), "inter-latin-600-normal.woff")),
  readFile(join(fontDir("jetbrains-mono"), "jetbrains-mono-latin-500-normal.woff")),
]);

/** Embeds the portrait when it is enabled and present; otherwise returns null. */
async function loadPortrait(): Promise<string | null> {
  if (!profile.hero.portrait.enabled) return null;
  try {
    const file = join(process.cwd(), "public", profile.hero.portrait.src);
    const data = await readFile(file, "base64");
    return `data:image/jpeg;base64,${data}`;
  } catch {
    return null;
  }
}

export default async function Image() {
  const portrait = await loadPortrait();
  const host = new URL(profile.siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: C.bg,
          fontFamily: "Inter",
          color: C.ink,
          padding: "64px 72px",
        }}
      >
        {/* Main row: text + portrait frame */}
        <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              paddingRight: 56,
            }}
          >
            <div
              style={{
                display: "flex",
                width: 56,
                height: 4,
                background: C.spark,
                marginBottom: 36,
              }}
            />
            <div
              style={{
                display: "flex",
                fontSize: 96,
                fontWeight: 600,
                letterSpacing: -3,
                lineHeight: 1.02,
              }}
            >
              {profile.name}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 24,
                fontSize: 34,
                fontWeight: 400,
                color: C.muted,
              }}
            >
              {profile.og.subtitle}
            </div>

          </div>

          {/* Portrait frame: shows eliav.jpg when enabled, otherwise a clean monogram */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 280,
              height: 350,
              borderRadius: 28,
              border: `1px solid ${C.line}`,
              background: C.card,
              overflow: "hidden",
            }}
          >
            {portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={portrait}
                width={280}
                height={350}
                style={{ width: 280, height: 350, objectFit: "cover", objectPosition: "50% 8%" }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  background: C.accentSoft,
                  color: C.accent,
                  fontSize: 44,
                  fontWeight: 600,
                }}
              >
                EN
              </div>
            )}
          </div>
        </div>

        {/* Proof line: full width so it stays on one line */}
        <div
          style={{
            display: "flex",
            marginBottom: 28,
            paddingTop: 20,
            paddingBottom: 20,
            borderTop: `1px solid ${C.line}`,
            borderBottom: `1px solid ${C.line}`,
            fontFamily: "JetBrains Mono",
            fontSize: 23,
            color: C.accent,
          }}
        >
          {profile.og.proof}
        </div>

        {/* Footer URL */}
        <div
          style={{
            display: "flex",
            fontFamily: "JetBrains Mono",
            fontSize: 22,
            color: C.muted,
          }}
        >
          {host}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: inter400, weight: 400, style: "normal" },
        { name: "Inter", data: inter600, weight: 600, style: "normal" },
        { name: "JetBrains Mono", data: mono500, weight: 500, style: "normal" },
      ],
    },
  );
}
