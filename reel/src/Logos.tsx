import React from "react";
import { C } from "./lib";

// Concept marks for the placeholder clients listed on the website.
// Each takes `dot` (0→1) to drop its accent dot into place.
type P = { dot: number; accent: string };

const fontFamily = "'Inter Tight', sans-serif";
const drop = (dot: number) => ({ translate: `0 ${(1 - dot) * -160}px`, opacity: Math.min(1, dot * 3) });

const Alphastrix: React.FC<P> = () => (
  <svg viewBox="0 0 400 400" width="100%" height="100%">
    <rect x="70" y="50" width="260" height="260" rx="64" fill={C.ink} />
    <g transform="translate(70 50) scale(8.125)">
      <path d="M16 5 27 27H21L16 17 11 27H5L16 5Z" fill={C.acid} />
      <path d="M16 5 27 27H21L16 17Z" fill={C.iris} opacity=".85" />
    </g>
    <text x="200" y="372" textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={44} letterSpacing={-1.5} fill={C.ink}>
      Alphastrix Digital
    </text>
  </svg>
);

const Nova: React.FC<P> = ({ dot, accent }) => (
  <svg viewBox="0 0 400 400" width="100%" height="100%">
    <circle cx="200" cy="165" r="98" fill="none" stroke={C.ink} strokeWidth="28" />
    <path d="M200 112 L212 153 L253 165 L212 177 L200 218 L188 177 L147 165 L188 153Z" fill={C.ink} />
    <circle cx="290" cy="82" r="26" fill={accent} style={drop(dot)} />
    <text x="200" y="365" textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={96} letterSpacing={-5} fill={C.ink}>
      nova
    </text>
  </svg>
);

const Brightpath: React.FC<P> = ({ dot, accent }) => (
  <svg viewBox="0 0 400 400" width="100%" height="100%">
    <path d="M70 290 C 170 290, 130 170, 215 170 S 290 80, 325 80" fill="none" stroke={C.ink} strokeWidth="34" strokeLinecap="round" />
    <path d="M70 290 C 170 290, 130 170, 215 170 S 290 80, 325 80" fill="none" stroke={C.bone} strokeWidth="6" strokeDasharray="14 16" strokeLinecap="round" />
    <circle cx="325" cy="80" r="30" fill={accent} style={drop(dot)} />
    <text x="200" y="370" textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={66} letterSpacing={-3} fill={C.ink}>
      brightpath
    </text>
  </svg>
);

const UrbanNest: React.FC<P> = ({ dot, accent }) => (
  <svg viewBox="0 0 400 400" width="100%" height="100%">
    <polyline points="80,190 200,82 320,190" fill="none" stroke={C.ink} strokeWidth="30" strokeLinejoin="miter" strokeLinecap="square" />
    <text x="200" y="300" textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={150} letterSpacing={-10} fill={C.ink}>
      un
    </text>
    <circle cx="200" cy="150" r="18" fill={accent} style={drop(dot)} />
    <text x="200" y="372" textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={36} letterSpacing={9} fill={C.ink}>
      URBAN NEST
    </text>
  </svg>
);

const Fitcore: React.FC<P> = ({ dot, accent }) => (
  <svg viewBox="0 0 400 400" width="100%" height="100%">
    <rect x="125" y="60" width="56" height="236" fill={C.ink} />
    <rect x="125" y="60" width="170" height="54" fill={C.ink} />
    <rect x="125" y="160" width="120" height="48" rx="24" fill={C.ink} />
    <circle cx="282" cy="184" r="30" fill={accent} style={drop(dot)} />
    <text x="200" y="370" textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={58} letterSpacing={6} fill={C.ink}>
      FITCORE
    </text>
  </svg>
);

export const LOGO_MARKS: Record<string, React.FC<P>> = {
  alphastrix: Alphastrix,
  nova: Nova,
  brightpath: Brightpath,
  urbannest: UrbanNest,
  fitcore: Fitcore,
};
