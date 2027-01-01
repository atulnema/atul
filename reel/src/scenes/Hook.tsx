import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { hook } from "../content";
import { C, Line, Period, SANS, inExpo, tw } from "../lib";

// "Every project starts with a dot." The dot drops in as the full stop,
// then the camera dives into it and it floods the screen.
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: f - 30, fps, config: { damping: 15, stiffness: 150, mass: 0.8 } });
  const squash = 1 + 0.35 * Math.max(0, Math.sin(Math.min(1, Math.max(0, (f - 36) / 8)) * Math.PI)) * (f < 44 ? 1 : 0);
  const grow = tw(f, 88, 119, 1, 95, inExpo);

  return (
    <AbsoluteFill style={{ background: C.bone, fontFamily: SANS, color: C.ink }}>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 690,
          fontSize: 158,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}
      >
        {hook.lines.map((l, i) => (
          <Line key={l} f={f} start={4 + i * 7} unclipAfter={i === hook.lines.length - 1 ? 30 : undefined}>
            {i === hook.lines.length - 1 ? (
              <span style={{ position: "relative" }}>
                {l}
                <Period
                  color={C.iris}
                  style={{
                    position: "relative",
                    zIndex: 5,
                    translate: `0 ${(1 - drop) * -1100}px`,
                    scale: `${grow * (1 + (squash - 1) * 0.6)} ${grow / squash}`,
                    transformOrigin: "50% 50%",
                  }}
                />
              </span>
            ) : (
              l
            )}
          </Line>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 1260,
          fontSize: 40,
          color: "#6E6C78",
          letterSpacing: "-0.01em",
          opacity: tw(f, 46, 60, 0, 1) * tw(f, 84, 92, 1, 0),
        }}
      >
        (even the big ones)
      </div>
    </AbsoluteFill>
  );
};
