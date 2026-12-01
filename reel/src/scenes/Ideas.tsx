import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ChapterHeader } from "../ChapterHeader";
import { ideas } from "../content";
import { C, SANS, backOut, inExpo, inOut, tw } from "../lib";

export const IDEA_START = 50;
export const IDEA_EACH = 30;
export const ideasDuration = IDEA_START + ideas.length * IDEA_EACH + 4;

const dotBase: React.CSSProperties = {
  position: "absolute",
  left: "50%",
  top: "0.035em",
  width: "0.19em",
  height: "0.19em",
  marginLeft: "-0.095em",
  borderRadius: "50%",
  background: C.acid,
};

const Click: React.FC<{ t: number }> = ({ t }) => {
  const cursor = tw(t, 4, 14, 1, 0, inOut);
  const press = t >= 14 && t < 18 ? 0.82 : 1;
  return (
    <>
      cl
      <span style={{ position: "relative", display: "inline-block" }}>
        ı
        <span style={{ ...dotBase, scale: String(t >= 14 && t < 18 ? 1.35 : 1) }} />
        {[0, 5].map((d) => (
          <span
            key={d}
            style={{
              ...dotBase,
              background: "transparent",
              border: `4px solid ${C.acid}`,
              boxSizing: "border-box",
              scale: String(tw(t, 15 + d, 27 + d, 1, 4.5)),
              opacity: tw(t, 15 + d, 27 + d, 0.9, 0) * (t >= 15 + d ? 1 : 0),
            }}
          />
        ))}
        <svg
          viewBox="0 0 24 24"
          width="0.36em"
          height="0.36em"
          style={{
            position: "absolute",
            left: "48%",
            top: "0.11em",
            translate: `${cursor * 380}px ${cursor * 520}px`,
            scale: String(press),
            transformOrigin: "0 0",
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,.6))",
          }}
        >
          <path d="M4 2 L4 20 L9 15.5 L12.5 22 L15.5 20.5 L12 14 L19 14 Z" fill={C.bone} stroke={C.ink} strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </span>
      ck
    </>
  );
};

const Rank: React.FC<{ t: number }> = ({ t }) => {
  const steps = [90, 30, -30, -90];
  return (
    <>
      {"rank".split("").map((ch, i) => (
        <span key={i} style={{ display: "inline-block", position: "relative", translate: `0 ${tw(t, 2 + i * 2, 14 + i * 2, 0, steps[i], backOut)}px` }}>
          {ch}
          {i === 3 ? (
            <span
              style={{
                ...dotBase,
                top: "-0.22em",
                width: "0.24em",
                height: "0.24em",
                marginLeft: "-0.12em",
                translate: `0 ${tw(t, 12, 20, -500, 0, backOut)}px`,
                opacity: t >= 12 ? 1 : 0,
              }}
            />
          ) : null}
        </span>
      ))}
    </>
  );
};

const Grow: React.FC<{ t: number }> = ({ t }) => {
  const target = [0.52, 0.7, 0.86, 1.06];
  return (
    <>
      {["g", "r", "o", "w"].map((ch, i) => {
        const s = tw(t, 3 + i * 2, 18 + i * 2, 0.4, target[i], backOut);
        return ch === "o" ? (
          <span
            key={i}
            style={{
              display: "inline-block",
              width: `${0.5 * s}em`,
              height: `${0.5 * s}em`,
              margin: `0 ${0.03 * s}em`,
              borderRadius: "50%",
              background: C.acid,
            }}
          />
        ) : (
          <span key={i} style={{ display: "inline-block", fontSize: `${s}em` }}>
            {ch}
          </span>
        );
      })}
    </>
  );
};

const Viral: React.FC<{ t: number }> = ({ t }) => {
  const n = 14;
  return (
    <>
      v
      <span style={{ position: "relative", display: "inline-block" }}>
        ı
        <span style={dotBase} />
        {Array.from({ length: n }).map((_, k) => {
          const ang = (k / n) * Math.PI * 2 + 0.3;
          const dist = 170 + ((k * 37) % 5) * 55;
          const p = tw(t, 6 + (k % 4), 20 + (k % 4), 0, 1);
          return (
            <span
              key={k}
              style={{
                ...dotBase,
                translate: `${Math.cos(ang) * dist * p}px ${Math.sin(ang) * dist * p}px`,
                scale: String(t < 6 ? 0 : 1 - p * 0.45),
                opacity: k % 3 === 0 ? 1 : 0.85,
                background: k % 3 === 0 ? C.acid : C.bone,
              }}
            />
          );
        })}
      </span>
      ral
    </>
  );
};

const WORDS: Record<string, React.FC<{ t: number }>> = { click: Click, rank: Rank, grow: Grow, viral: Viral };

export const Ideas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: SANS, color: C.bone, overflow: "hidden" }}>
      {ideas.map((w, i) => {
        const t = f - (IDEA_START + i * IDEA_EACH);
        if (t < 0 || t >= IDEA_EACH) return null;
        const Word = WORDS[w];
        const out = tw(t, IDEA_EACH - 5, IDEA_EACH, 0, 1, inExpo);
        return (
          <div
            key={w}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 860,
              textAlign: "center",
              fontSize: 250,
              fontWeight: 700,
              letterSpacing: "-0.055em",
              lineHeight: 1,
              opacity: tw(t, 0, 5, 0, 1) * (1 - out),
              filter: `blur(${tw(t, 0, 7, 22, 0) + out * 20}px)`,
              translate: `0 ${tw(t, 0, 9, 50, 0) - out * 40}px`,
            }}
          >
            {Word ? <Word t={t} /> : w}
          </div>
        );
      })}
      <ChapterHeader f={f} kicker="I play with" title="ideas" sub="Wordplay & motion" dark exit={ideasDuration - 12} />
    </AbsoluteFill>
  );
};
