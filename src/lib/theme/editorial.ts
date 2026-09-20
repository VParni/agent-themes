import type { Theme } from "./types";

export const editorialTheme: Theme = {
  id: "editorial",
  name: "Editorial",
  googleFontsUrl:
    "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Inter:wght@400..700&display=swap",
  typography: {
    fontDisplay: "'Fraunces', serif",
    fontBody: "'Inter', sans-serif",
    scale: {
      "-1": "14px",
      "0": "18px",
      "1": "24px",
      "2": "32px",
      "3": "43px",
      "4": "57px",
      "5": "76px",
    },
    leadingTight: "1.05",
    leadingNormal: "1.65",
    leadingLoose: "1.65",
    trackingDisplay: "-0.02em",
    measure: "68ch",
  },
  space: {
    scale: {
      1: "4px",
      2: "8px",
      3: "16px",
      4: "24px",
      5: "40px",
      6: "64px",
      7: "96px",
      8: "160px",
    },
    sectionY: "160px",
    gutter: "40px",
  },
  form: {
    radius: "0px",
    borderWidth: "1px",
    imageRatio: "3 / 2",
    heroHeight: "min(88svh, 900px)",
    imageFilter: "grayscale(1) contrast(1.05)",
    imageFit: "cover",
  },
  color: {
    background: "#FAFAF8",
    foreground: "#141414",
    muted: "#EFEEEA",
    mutedForeground: "#6B6864",
    accent: "#1A3D32",
    accentForeground: "#FDFCFA",
    border: "#E2DDD5",
    scrim: "rgba(10, 10, 10, 0.82)",
    onMedia: "#FDFCFA",
  },
};
