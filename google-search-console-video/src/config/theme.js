// Design tokens. Change colours, fonts and scene timings here.
export const C = { bg: "#080B12", bg2: "#101827", cyan: "#28D7FF", blue: "#397BFF", violet: "#865DFF", white: "#FFFFFF", sub: "#A9B5C8", ok: "#42DCA5", warn: "#FFB84D" };
export const FPS = 60, DURATION = 90, W = 1080, H = 1920;
// Locked storyboard timing, seconds
export const SCENES = {
  s1: [0, 7], s2: [7, 17], s3: [17, 27], s4: [27, 38], s5: [38, 49], s6: [49, 60], s7: [60, 71], s8: [71, 82], s9: [82, 90],
};
export const EASE = { enter: "expo.out", move: "power3.inOut", exit: "power3.in", snap: "back.out(1.5)", settle: "power4.out" };
