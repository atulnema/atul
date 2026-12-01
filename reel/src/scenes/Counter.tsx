import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { counter } from "../content";
import { C, H, SANS, W, backOut, tw } from "../lib";

export const STAGE_EACH = 15;
export const counterDuration = STAGE_EACH * (counter.stages.length - 1) + 45;

export const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const n = counter.stages.length;
  const k = Math.min(n - 1, Math.floor(f / STAGE_EACH));
  const t = f - k * STAGE_EACH;
  const { cols, rows, label } = counter.stages[k];
  const cw = W / cols;
  const ch = H / rows;
  const size = Math.min(70, Math.min(cw, ch) * 0.3);
  const accent = Math.floor(cols * rows * 0.73);
  const end = tw(f, counterDuration - 12, counterDuration, 1, 0);

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: SANS, color: C.bone }}>
      {Array.from({ length: cols * rows }).map((_, i) => {
        const x = (i % cols) + 0.5;
        const y = Math.floor(i / cols) + 0.5;
        const d = Math.hypot(x / cols - 0.5, (y / rows - 0.5) * (H / W)) / 1.1;
        const s = tw(t, d * 9, d * 9 + 9, 0, 1, backOut);
        return (
          <div
            key={`${k}-${i}`}
            style={{
              position: "absolute",
              left: x * cw - size / 2,
              top: y * ch - size / 2,
              width: size,
              height: size,
              borderRadius: "50%",
              background: i === accent ? C.acid : C.bone,
              scale: String(s * end),
            }}
          />
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", opacity: end }}>
        <div
          style={{
            background: C.ink,
            padding: "34px 70px 40px",
            borderRadius: 30,
            textAlign: "center",
            boxShadow: `0 0 0 30px ${C.ink}`,
          }}
        >
          <div style={{ fontSize: 190, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1, scale: String(tw(t, 0, 9, 1.25, 1)) }}>{label}</div>
          <div style={{ fontSize: 52, fontWeight: 500, letterSpacing: "-0.02em", marginTop: 6 }}>{counter.caption}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
