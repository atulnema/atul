import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ChapterHeader } from "../ChapterHeader";
import { campaigns, roas } from "../content";
import { C, Line, SANS, SERIF, inOut, outExpo, tw } from "../lib";

export const campaignsDuration = 168;

const CARD_W = 620;
const CARD_H = 760;
const settle = [
  { x: -18, r: -5 },
  { x: 16, r: 4 },
  { x: -10, r: -2 },
  { x: 0, r: 1 },
];
const throwIn = [
  { x: -500, r: -24 },
  { x: 520, r: 20 },
  { x: -460, r: -16 },
  { x: 300, r: 12 },
];

const N = 22;
const pts = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  return { x: 90 + t * 900, y: 1590 - Math.pow(t, 1.7) * 190 - Math.sin(i * 1.9) * 16 * (1 - t * 0.5) };
});

export const Campaigns: React.FC = () => {
  const f = useCurrentFrame();
  const chart = tw(f, 112, 146, 0, 1, inOut);
  const lift = tw(f, 106, 124, 0, -90, inOut);
  const idx = chart * (N - 1);
  const a = pts[Math.floor(idx)];
  const b = pts[Math.min(N - 1, Math.floor(idx) + 1)];
  const fr = idx - Math.floor(idx);
  const tip = { x: a.x + (b.x - a.x) * fr, y: a.y + (b.y - a.y) * fr };

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: SANS, color: C.bone, overflow: "hidden" }}>
      {campaigns.map((c, k) => {
        const s = 46 + k * 15;
        const p = tw(f, s, s + 18, 0, 1, outExpo);
        if (f < s) return null;
        return (
          <div
            key={c.client}
            style={{
              position: "absolute",
              left: 540 - CARD_W / 2,
              top: 600,
              width: CARD_W,
              height: CARD_H,
              borderRadius: 44,
              overflow: "hidden",
              border: "2px solid rgba(242,239,233,.1)",
              boxShadow: "0 50px 100px rgba(0,0,0,.55)",
              translate: `${throwIn[k % 4].x * (1 - p) + settle[k % 4].x}px ${(1 - p) * 1300 + lift}px`,
              rotate: `${throwIn[k % 4].r * (1 - p) + settle[k % 4].r}deg`,
              background: `linear-gradient(135deg, ${c.from} 0%, ${c.via} 55%, #0B0B10 100%)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: 0.5,
                backgroundImage:
                  "linear-gradient(to right, rgba(242,239,233,.07) 2px, transparent 2px), linear-gradient(to bottom, rgba(242,239,233,.07) 2px, transparent 2px)",
                backgroundSize: "88px 88px",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: -20,
                top: 10,
                fontSize: 300,
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: "-0.06em",
                color: "transparent",
                WebkitTextStroke: "2px rgba(242,239,233,.28)",
              }}
            >
              {String(k + 1).padStart(2, "0")}
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "160px 48px 48px",
                background: `linear-gradient(0deg, ${C.ink} 0%, ${C.ink}99 55%, transparent 100%)`,
              }}
            >
              <div style={{ fontSize: 24, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(242,239,233,.6)" }}>{c.category}</div>
              <div style={{ fontSize: 60, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 14 }}>{c.client}</div>
              <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 54, color: C.acid, marginTop: 6 }}>{c.result}</div>
            </div>
          </div>
        );
      })}

      {/* growth line */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: tw(f, 110, 118, 0, 1) }}>
        <defs>
          <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={C.acid} stopOpacity=".25" />
            <stop offset="1" stopColor={C.acid} stopOpacity="0" />
          </linearGradient>
          <clipPath id="reveal">
            <rect x="0" y="0" width={90 + chart * 900} height="1920" />
          </clipPath>
        </defs>
        <g clipPath="url(#reveal)">
          <path d={`M${pts.map((p) => `${p.x} ${p.y}`).join(" L")} L990 1660 L90 1660 Z`} fill="url(#fill)" />
          <polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={C.acid} strokeWidth="6" strokeLinejoin="round" />
        </g>
        <line x1="90" x2="990" y1="1660" y2="1660" stroke="rgba(242,239,233,.15)" strokeWidth="2" />
        <circle cx={tip.x} cy={tip.y} r="26" fill={C.acid} opacity=".25" />
        <circle cx={tip.x} cy={tip.y} r="14" fill={C.acid} />
      </svg>
      <div style={{ position: "absolute", left: 90, top: 1300, fontSize: 64, fontWeight: 700, letterSpacing: "-0.04em" }}>
        <Line f={f} start={122}>
          {roas}
        </Line>
      </div>

      <ChapterHeader f={f} kicker="I run" title="campaigns" sub="Performance ads · SEO · Social" dark />

      <AbsoluteFill style={{ background: C.ink, opacity: tw(f, campaignsDuration - 10, campaignsDuration, 0, 1) }} />
    </AbsoluteFill>
  );
};
