import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { closing, person, portrait } from "../content";
import { C, Line, Period, SANS, backOut, inExpo, inOut, tw } from "../lib";

export const outroDuration = 160;

const COLS = 58;
const ROWS = 72;
const CELL = 1080 / COLS;

/** Samples an image down to a COLS × ROWS brightness grid (0..1). */
const useLuma = (src: string) => {
  const [luma, setLuma] = useState<number[] | null>(null);
  const [handle] = useState(() => delayRender("halftone image"));
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = COLS;
      canvas.height = ROWS;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, COLS, ROWS);
      ctx.imageSmoothingQuality = "high";
      const s = Math.max(COLS / img.naturalWidth, ROWS / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.drawImage(img, (COLS - w) / 2, (ROWS - h) / 2, w, h);
      const d = ctx.getImageData(0, 0, COLS, ROWS).data;
      const out: number[] = [];
      for (let i = 0; i < COLS * ROWS; i++) {
        out.push((0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255);
      }
      setLuma(out);
      continueRender(handle);
    };
    img.onerror = () => {
      setLuma([]);
      continueRender(handle);
    };
    img.src = staticFile(src);
  }, [handle, src]);
  return luma;
};

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const luma = useLuma(portrait);
  const collapse = tw(f, 132, 150, 0, 1, inExpo);
  const swap = 74;

  // pick one bright dot to be the accent
  let accent = -1;
  if (luma && luma.length) {
    const bright = luma.map((v, i) => (v > 0.55 ? i : -1)).filter((i) => i >= 0);
    accent = bright[Math.floor(bright.length * 0.62)] ?? -1;
  }

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: SANS, color: C.bone, overflow: "hidden" }}>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        {luma?.map((v, i) => {
          const cx = (i % COLS + 0.5) * CELL;
          const cy = (Math.floor(i / COLS) + 0.5) * CELL;
          const fadeY = tw(cy, 980, 1300, 1, 0, (t) => t);
          const d = Math.hypot(cx - 540, cy - 640) / 900;
          const appear = tw(f, d * 22, d * 22 + 16, 0, 1, backOut);
          const isAccent = i === accent;
          const r = (CELL / 2) * Math.pow(v, 0.85) * fadeY * appear * (isAccent ? 1 : 1 - collapse);
          if ((r < 0.4 && !isAccent) || (isAccent && f >= 140)) return null;
          return <circle key={i} cx={cx} cy={cy} r={isAccent ? Math.max(r, CELL * 0.45 * appear) : r} fill={isAccent ? C.acid : C.bone} />;
        })}
      </svg>
      {/* accent dot slides to centre once everything else has collapsed */}
      {accent >= 0 ? (
        <div
          style={{
            position: "absolute",
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: C.acid,
            left: tw(f, 140, 158, ((accent % COLS) + 0.5) * CELL, 540, inOut) - 20,
            top: tw(f, 140, 158, (Math.floor(accent / COLS) + 0.5) * CELL, 960, inOut) - 20,
            opacity: f >= 140 ? 1 : 0,
          }}
        />
      ) : null}

      <div style={{ position: "absolute", left: 80, top: 1250, opacity: 1 - collapse }}>
        {f < swap + 14 ? (
          <>
            <Line f={f} start={18} exit={swap} style={{ fontSize: 50, color: C.mist, letterSpacing: "-0.02em" }}>
              {closing.count}
            </Line>
            <Line f={f} start={26} exit={swap + 2} style={{ fontSize: 84, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1.05 }}>
              {closing.line}
              <Period color={C.acid} scale={tw(f, 40, 52, 0, 1, backOut)} />
            </Line>
          </>
        ) : (
          <>
            <Line f={f} start={swap + 10} style={{ fontSize: 104, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
              {person.name}
              <Period color={C.acid} />
            </Line>
            <Line f={f} start={swap + 16} style={{ fontSize: 42, color: C.mist, marginTop: 16, letterSpacing: "-0.01em" }}>
              {person.services}
            </Line>
            <Line f={f} start={swap + 22} style={{ marginTop: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 44, fontWeight: 600, letterSpacing: "-0.02em" }}>
                <svg viewBox="0 0 32 32" width="58" height="58">
                  <rect width="32" height="32" rx="8" fill={C.ink3} />
                  <path d="M16 5 27 27H21L16 17 11 27H5L16 5Z" fill={C.acid} />
                  <path d="M16 5 27 27H21L16 17Z" fill={C.iris} opacity=".85" />
                </svg>
                {person.studio}
                <span style={{ color: C.mist, fontWeight: 400 }}>{person.handle}</span>
              </div>
            </Line>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
