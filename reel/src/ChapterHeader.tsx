import React from "react";
import { C, Line, SANS, backOut, inOut, tw, withDot } from "./lib";

/**
 * "I design / identities" appears big in the middle, then shrinks to the
 * top-left corner where it sits as a label for the rest of the chapter.
 */
export const ChapterHeader: React.FC<{
  f: number;
  kicker: string;
  title: string;
  sub: string;
  dark?: boolean;
  exit?: number;
}> = ({ f, kicker, title, sub, dark = false, exit }) => {
  const ink = dark ? C.bone : C.ink;
  const accent = dark ? C.acid : C.iris;
  const k = tw(f, 30, 48, 0, 1, inOut); // 0 = big centred, 1 = small corner
  const fade = exit === undefined ? 1 : tw(f, exit, exit + 10, 1, 0);

  return (
    <div
      style={{
        position: "absolute",
        left: 80 - 8 * k,
        top: 790 - 590 * k,
        transformOrigin: "0 0",
        scale: String(1 - 0.6 * k),
        fontFamily: SANS,
        color: ink,
        opacity: fade,
        letterSpacing: "-0.045em",
        lineHeight: 1,
        fontWeight: 700,
      }}
    >
      <Line f={f} start={0} style={{ fontSize: 150 - 80 * k, fontWeight: 700 - 200 * k, opacity: 1 - 0.35 * k }}>
        {kicker}
      </Line>
      <Line f={f} start={5} style={{ fontSize: 150 }}>
        {withDot(title, accent, tw(f, 12, 26, 0, 1, backOut))}
      </Line>
      <div
        style={{
          fontSize: 52,
          fontWeight: 400,
          letterSpacing: "-0.01em",
          marginTop: 22,
          color: dark ? C.mist : "#6E6C78",
          opacity: tw(f, 42, 56, 0, 1),
          translate: `0 ${tw(f, 42, 56, 20, 0)}px`,
        }}
      >
        {sub}
      </div>
    </div>
  );
};
