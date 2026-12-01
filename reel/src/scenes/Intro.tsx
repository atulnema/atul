import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { person } from "../content";
import { C, DottedI, Line, Period, SANS, backOut, inOut, tw } from "../lib";

// The violet flood from the hook shrinks back down into the dot of "Hi".
export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = tw(f, 0, 18, 95, 1, inOut);
  const out = tw(f, 62, 74, 0, -110, (t) => t * t * t);

  return (
    <AbsoluteFill style={{ background: C.bone, fontFamily: SANS, color: C.ink }}>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 760,
          fontSize: 172,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}
      >
        <div style={{ overflow: f < 18 ? "visible" : "hidden", padding: "0.06em 0 0.14em", margin: "-0.06em 0 -0.14em" }}>
          <div style={{ translate: `0 ${out}%`, whiteSpace: "nowrap" }}>
            H
            <DottedI color={C.iris} scale={shrink} dotStyle={{ zIndex: 5 }} />
            <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
              <span style={{ display: "inline-block", translate: `${tw(f, 14, 32, -105, 0)}% 0` }}>, I&rsquo;m</span>
            </span>
          </div>
        </div>
        <Line f={f} start={22} exit={64}>
          <span style={{ whiteSpace: "nowrap" }}>
            {person.name}
            <Period color={C.iris} scale={tw(f, 34, 46, 0, 1, backOut)} />
          </span>
        </Line>
      </div>
    </AbsoluteFill>
  );
};
