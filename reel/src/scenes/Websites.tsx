import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { ChapterHeader } from "../ChapterHeader";
import { web } from "../content";
import { C, Line, SANS, backOut, inExpo, inOut, tw } from "../lib";

export const websitesDuration = 176;

const PHONE_W = 450;
const PHONE_H = 930;

export const Websites: React.FC = () => {
  const f = useCurrentFrame();
  const phoneIn = tw(f, 40, 62, 1, 0, outBack);
  const phoneOut = tw(f, 108, 126, 0, 1, inExpo);
  const gridIn = tw(f, 110, 136, 0, 1, inOut);

  return (
    <AbsoluteFill style={{ background: C.ink, fontFamily: SANS, color: C.bone, overflow: "hidden" }}>
      {/* glow behind the phone, like the site hero */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 620,
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${C.iris}55 0%, transparent 65%)`,
          opacity: tw(f, 40, 70, 0, 1) * (1 - phoneOut),
        }}
      />

      {/* wall of desktop screens */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: gridIn,
          rotate: "-12deg",
          scale: String(1.5 - 0.25 * gridIn),
        }}
      >
        {[0, 1, 2].map((col) => (
          <div
            key={col}
            style={{
              position: "absolute",
              left: -330 + col * 600,
              top: -700,
              width: 570,
              display: "flex",
              flexDirection: "column",
              gap: 30,
              translate: `0 ${(col % 2 === 0 ? -1 : 1) * (f - 110) * 3.2 + (col === 1 ? -420 : 0)}px`,
            }}
          >
            {Array.from({ length: 9 }).map((_, k) => (
              <div
                key={k}
                style={{
                  width: 570,
                  height: 356,
                  borderRadius: 22,
                  overflow: "hidden",
                  border: `2px solid ${C.ink3}`,
                  boxShadow: "0 30px 60px rgba(0,0,0,.45)",
                }}
              >
                <Img
                  src={staticFile(web.gridScreens[(k * 3 + col) % web.gridScreens.length])}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.ink} 0%, ${C.ink}00 22%, ${C.ink}00 70%, ${C.ink} 100%)`, opacity: gridIn }} />

      {/* phone */}
      <div
        style={{
          position: "absolute",
          left: 540 - PHONE_W / 2,
          top: 590,
          width: PHONE_W,
          height: PHONE_H,
          borderRadius: 70,
          border: `14px solid ${C.ink3}`,
          background: C.ink2,
          overflow: "hidden",
          boxShadow: "0 60px 120px rgba(0,0,0,.6)",
          translate: `0 ${phoneIn * 1400}px`,
          scale: String(1 - phoneOut * 0.55),
          opacity: 1 - phoneOut,
        }}
      >
        {web.phoneScreens.map((src, k) => {
          const s = 58 + k * 13;
          return (
            <Img
              key={src}
              src={staticFile(src)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
                translate: k === 0 ? "0 0" : `0 ${tw(f, s, s + 10, 100, 0, inOut)}%`,
              }}
            />
          );
        })}
        <div style={{ position: "absolute", top: 16, left: "50%", width: 120, height: 34, marginLeft: -60, borderRadius: 20, background: C.ink }} />
      </div>

      {/* tags from the site's services */}
      {web.tags.map((tag, i) => {
        const pos = [
          { left: 90, top: 780, rot: -6 },
          { left: 700, top: 1010, rot: 5 },
          { left: 120, top: 1290, rot: 3 },
        ][i % 3];
        return (
          <div
            key={tag}
            style={{
              position: "absolute",
              left: pos.left,
              top: pos.top,
              padding: "18px 34px",
              borderRadius: 60,
              background: i === 1 ? C.bone : C.acid,
              color: C.ink,
              fontSize: 38,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              rotate: `${pos.rot}deg`,
              scale: String(tw(f, 66 + i * 7, 80 + i * 7, 0, 1, backOut) * (1 - phoneOut)),
            }}
          >
            {tag}
          </div>
        );
      })}

      {/* caption over the wall */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            background: C.ink,
            padding: "26px 44px",
            borderRadius: 26,
            fontSize: 74,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            opacity: tw(f, 126, 134, 0, 1),
            boxShadow: "0 30px 80px rgba(0,0,0,.7)",
          }}
        >
          <Line f={f} start={128}>
            {web.caption}
          </Line>
        </div>
      </div>

      <ChapterHeader f={f} kicker="I build" title="websites" sub="UI/UX · Design & development" dark />

      <AbsoluteFill style={{ background: C.ink, opacity: tw(f, websitesDuration - 10, websitesDuration, 0, 1) }} />
    </AbsoluteFill>
  );
};

function outBack(t: number) {
  return backOut(t);
}
