import React from "react";
import { Easing, interpolate, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

export const C = {
  bone: "#F2EFE9",
  ink: "#07070A",
  ink2: "#121219",
  ink3: "#1C1C26",
  mist: "#9A98A6",
  acid: "#C8FF4D",
  iris: "#7C5CFF",
};

export const SANS = "'Inter Tight', sans-serif";
export const SERIF = "'Instrument Serif', serif";
export const W = 1080;
export const H = 1920;

for (const weight of ["400", "500", "600", "700"]) {
  loadFont({
    family: "Inter Tight",
    url: staticFile(`fonts/inter-tight-latin-${weight}-normal.woff2`),
    weight,
  });
}
loadFont({
  family: "Instrument Serif",
  url: staticFile("fonts/instrument-serif-latin-400-normal.woff2"),
  weight: "400",
});
loadFont({
  family: "Instrument Serif",
  url: staticFile("fonts/instrument-serif-latin-400-italic.woff2"),
  weight: "400",
  style: "italic",
});

export const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
export const inExpo = Easing.bezier(0.7, 0, 0.84, 0);
export const backOut = Easing.bezier(0.34, 1.56, 0.64, 1);

/** Clamped tween from `from` to `to` between frames a and b. */
export const tw = (
  f: number,
  a: number,
  b: number,
  from: number,
  to: number,
  easing: (t: number) => number = outExpo,
) =>
  interpolate(f, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Text line that slides up out of a mask, and optionally slides out again. */
export const Line: React.FC<{
  f: number;
  start: number;
  exit?: number;
  dur?: number;
  unclipAfter?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ f, start, exit, dur = 18, unclipAfter, style, children }) => {
  const y = tw(f, start, start + dur, 110, 0) + (exit === undefined ? 0 : tw(f, exit, exit + 12, 0, -110, inExpo));
  return (
    <div style={{ overflow: unclipAfter !== undefined && f >= unclipAfter ? "visible" : "hidden", padding: "0.06em 0 0.14em", margin: "-0.06em 0 -0.14em", ...style }}>
      <div style={{ translate: `0 ${y}%` }}>{children}</div>
    </div>
  );
};

/** A dotless ı with an animatable round dot sitting where the tittle goes. */
export const DottedI: React.FC<{ color: string; scale?: number; dotStyle?: React.CSSProperties }> = ({
  color,
  scale = 1,
  dotStyle,
}) => (
  <span style={{ position: "relative", display: "inline-block" }}>
    ı
    <span
      style={{
        position: "absolute",
        left: "50%",
        top: "0.035em",
        width: "0.19em",
        height: "0.19em",
        marginLeft: "-0.095em",
        borderRadius: "50%",
        background: color,
        scale: String(scale),
        ...dotStyle,
      }}
    />
  </span>
);

/** Replace the first "i" in a word with a DottedI. */
export const withDot = (word: string, color: string, scale = 1, dotStyle?: React.CSSProperties) => {
  const k = word.indexOf("i");
  if (k < 0) return word;
  return (
    <>
      {word.slice(0, k)}
      <DottedI color={color} scale={scale} dotStyle={dotStyle} />
      {word.slice(k + 1)}
    </>
  );
};

/** Round full-stop dot, sized relative to the text. */
export const Period: React.FC<{ color: string; scale?: number; style?: React.CSSProperties }> = ({
  color,
  scale = 1,
  style,
}) => (
  <span
    style={{
      display: "inline-block",
      width: "0.19em",
      height: "0.19em",
      marginLeft: "0.04em",
      borderRadius: "50%",
      background: color,
      scale: String(scale),
      ...style,
    }}
  />
);
