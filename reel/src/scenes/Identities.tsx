import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { ChapterHeader } from "../ChapterHeader";
import { logos } from "../content";
import { LOGO_MARKS } from "../Logos";
import { C, SANS, backOut, inExpo, tw } from "../lib";

export const LOGO_START = 45;
export const LOGO_EACH = 30;
export const identitiesDuration = LOGO_START + logos.length * LOGO_EACH + 15;

const CX = 540;
const CY = 1010;

export const Identities: React.FC = () => {
  const f = useCurrentFrame();
  const end = LOGO_START + logos.length * LOGO_EACH;
  const guides = tw(f, LOGO_START - 8, LOGO_START + 10, 0, 1);

  return (
    <AbsoluteFill style={{ background: C.bone, fontFamily: SANS, color: C.ink, overflow: "hidden" }}>
      {/* construction guides */}
      <svg width="1080" height="1920" style={{ position: "absolute", opacity: guides * 0.5 }}>
        <line x1="0" x2="1080" y1={CY} y2={CY} stroke={C.ink} strokeOpacity=".12" strokeWidth="2" />
        <line x1={CX} x2={CX} y1={CY - 420 * guides} y2={CY + 420 * guides} stroke={C.ink} strokeOpacity=".12" strokeWidth="2" />
        <circle cx={CX} cy={CY} r={330} fill="none" stroke={C.ink} strokeOpacity=".14" strokeWidth="2" strokeDasharray="6 10" />
        <circle cx={CX} cy={CY} r={6} fill={C.iris} opacity={0.6} />
      </svg>

      {logos.map((logo, i) => {
        const t = f - (LOGO_START + i * LOGO_EACH);
        const last = i === logos.length - 1;
        if (t < 0 || (!last && t >= LOGO_EACH)) return null;
        const Mark = LOGO_MARKS[logo.id];
        const out = last ? 0 : tw(t, LOGO_EACH - 6, LOGO_EACH, 0, 1, inExpo);
        return (
          <React.Fragment key={logo.id}>
            <div
              style={{
                position: "absolute",
                left: CX - 280,
                top: CY - 280,
                width: 560,
                height: 560,
                opacity: tw(t, 0, 5, 0, 1) * (1 - out),
                scale: String(tw(t, 0, 12, 0.72, 1, backOut) + out * 0.1),
                filter: `blur(${tw(t, 0, 8, 18, 0) + out * 14}px)`,
              }}
            >
              {logo.src ? (
                <Img src={staticFile(logo.src)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              ) : Mark ? (
                <Mark dot={tw(t, 5, 17, 0, 1, backOut)} accent={C.iris} />
              ) : null}
            </div>
            {/* caption */}
            <div style={{ position: "absolute", left: 80, top: 1430, overflow: "hidden", height: 140 }}>
              <div style={{ translate: `0 ${tw(t, 2, 14, 100, 0) - out * 100}%`, display: "flex", alignItems: "baseline", gap: 22 }}>
                <span style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.04em" }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.02em" }}>{logo.label}</span>
                <span style={{ fontSize: 34, color: "#8A8896" }}>{logo.meta}</span>
              </div>
            </div>
          </React.Fragment>
        );
      })}

      <ChapterHeader f={f} kicker="I design" title="identities" sub="Logos & brand identity" />

      {/* the last dot floods the frame and takes us into the dark half */}
      <div
        style={{
          position: "absolute",
          left: CX - 40,
          top: CY - 40,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: C.ink,
          scale: String(tw(f, end, end + 15, 0, 32, inExpo)),
        }}
      />
    </AbsoluteFill>
  );
};
