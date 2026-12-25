// The picture WhatsApp, Instagram, Facebook, LinkedIn and X show when a link to this site is shared.
// Each page's opengraph-image.tsx calls shareCard() with its own words.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactElement } from "react";
import { ImageResponse } from "next/og";

export const cardSize = { width: 1200, height: 630 };
export const cardType = "image/png";

const BLUE = "#1f4fff";
const NAVY = "#0a1f44";

const line = { fill: "none", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const shapes: Record<string, ReactElement> = {
  chat: <g {...line}><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" /><path d="M13 8l-3 4h4l-3 4" /></g>,
  report: <g {...line}><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4" /><path d="M9 17v-3M12 17v-6M15 17v-4" /></g>,
  check: <g {...line}><circle cx="12" cy="12" r="9" /><path d="M8 12.3l2.8 2.8L16 9.5" /></g>,
  code: <g {...line}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9l3 3-3 3M13 15h4" /></g>,
};

// Bright pieces are solid tiles, the others are faint outlines behind the words.
const pieces = [
  { shape: "chat", size: 132, rot: -10, bright: true, pos: { left: 56, top: 48 } },
  { shape: "code", size: 150, rot: 8, bright: false, pos: { right: 64, top: 44 } },
  { shape: "report", size: 140, rot: 8, bright: false, pos: { left: 64, bottom: 44 } },
  { shape: "check", size: 132, rot: -8, bright: true, pos: { right: 60, bottom: 48 } },
];

type Card = {
  top: string;      // small line above, such as the area of work
  title: string;
  big?: string;     // a result, shown large under the title
  note?: string;    // plain sentence under the title or result
  home?: boolean;   // the name is the title, so it is not repeated at the bottom
};

export async function shareCard({ top, title, big, note, home }: Card) {
  const font = (w: number) => readFile(join(process.cwd(), "assets/fonts", `HankenGrotesk-${w}.ttf`));
  const [medium, heavy] = await Promise.all([font(500), font(800)]);
  const titleSize = home ? 158 : title.length > 34 ? 66 : title.length > 22 ? 78 : 96;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden",
          alignItems: "center", justifyContent: "center", background: BLUE, color: "#fff", fontFamily: "Hanken",
        }}
      >
        {/* Flat shapes, not gradients: gradients triple the file size, and WhatsApp can skip large images. */}
        <div style={{ position: "absolute", top: -330, right: -230, width: 760, height: 760, borderRadius: 380, background: "#3662ff" }} />
        <div style={{ position: "absolute", bottom: -380, left: -260, width: 760, height: 760, borderRadius: 380, background: "#1a43dc" }} />
        {pieces.map((p) => (
          <div
            key={p.shape}
            style={{
              position: "absolute", ...p.pos, width: p.size, height: p.size, display: "flex",
              alignItems: "center", justifyContent: "center", transform: `rotate(${p.rot}deg)`,
              borderRadius: 32, background: p.bright ? "#fff" : "transparent", opacity: p.bright ? 1 : 0.28,
            }}
          >
            <svg width={p.bright ? 84 : p.size} height={p.bright ? 84 : p.size} viewBox="0 0 24 24" stroke={p.bright ? BLUE : "#fff"}>
              {shapes[p.shape]}
            </svg>
          </div>
        ))}

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: home ? 1000 : 780 }}>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 500, letterSpacing: 6, color: "#d3deff" }}>
            {top.toUpperCase()}
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 18, fontSize: titleSize, fontWeight: 800, lineHeight: 1.02, textWrap: "balance", letterSpacing: titleSize * -0.04 }}>
            {title}
          </div>
          {big && (
            <div style={{ display: "flex", marginTop: 28, padding: "6px 30px 10px", borderRadius: 22, background: NAVY, fontSize: 64, fontWeight: 800, letterSpacing: -2 }}>
              {big}
            </div>
          )}
          {note && (
            <div style={{ display: "flex", justifyContent: "center", marginTop: big ? 18 : 26, maxWidth: home ? 700 : 740, fontSize: big ? 25 : 34, fontWeight: 500, lineHeight: 1.3, textWrap: "balance" }}>
              {note}
            </div>
          )}
          {!home && (
            <div style={{ display: "flex", alignItems: "center", marginTop: 32, fontSize: 30, fontWeight: 800 }}>
              <svg width="40" height="40" viewBox="0 0 32 32" style={{ marginRight: 14 }}>
                <rect width="32" height="32" rx="8" fill="#fff" />
                <path d="M8 23V9l8 9 8-9v14" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Mahd Sadiq
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...cardSize,
      fonts: [
        { name: "Hanken", data: medium, weight: 500, style: "normal" },
        { name: "Hanken", data: heavy, weight: 800, style: "normal" },
      ],
    },
  );
}
