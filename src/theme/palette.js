// The one place colours are defined. tailwind.config.js turns this into classes and
// CSS variables; charts and inline styles read the variables.
//
// The base is a paper set (light) and an ink set (dark) with one orange signal.
//
// What each colour means, everywhere:
//   signal  the page's main action, and whatever is on, picked, done so far or new; the logo
//   action  every other button
//   accent  (teal) links and the text of quiet tags
//   moss    live, published, healthy
//   amber   needs your attention
//   brick   failed or destructive
//   stone   everything else
//
// Ramps work the same way in both modes:
//   50–300   tints. As backgrounds and borders they turn dark in dark mode.
//   400–900  solids. As backgrounds they stay put, so white text on them is always readable.
//            As text, 500–900 turn light in dark mode.

const fixed = {
  teal: {
    50: "#F0F4F4", 100: "#E3EBEC", 200: "#C3D2D4", 300: "#9CC3C8", 400: "#6F979C",
    500: "#47777E", 600: "#2E5F66", 700: "#354649", 800: "#2A383A", 900: "#1F2A2C", 950: "#151D1E",
  },
  stone: {
    50: "#F6F6F4", 100: "#EDEDEA", 200: "#DBDBD6", 300: "#C6C6C0", 400: "#A8A8A2",
    500: "#696963", 600: "#5C5C58", 700: "#3A3A3A", 800: "#2B2B2B", 900: "#232323", 950: "#1A1A1A",
  },
  moss: {
    50: "#EEF4EE", 100: "#DEEADF", 200: "#BFD5C1", 300: "#9FCBA6", 400: "#6FA178",
    500: "#45804F", 600: "#356B3F", 700: "#305C37", 800: "#244629", 900: "#18301B", 950: "#0E1D10",
  },
  amber: {
    50: "#FBF5E6", 100: "#F6E9C8", 200: "#EBD49A", 300: "#E3BF6B", 400: "#D09A2C",
    500: "#B27B0E", 600: "#8F5F00", 700: "#754D00", 800: "#573900", 900: "#3A2600", 950: "#201500",
  },
  brick: {
    50: "#FBEFF0", 100: "#F6DFE1", 200: "#EBC2C6", 300: "#EBA3AA", 400: "#D9646F",
    500: "#C73B49", 600: "#B02435", 700: "#931B2A", 800: "#6F1420", 900: "#4A0D15", 950: "#2B070C",
  },
};

/** Dark-mode backgrounds and borders for the tint steps. */
const darkTints = {
  teal: { 50: "#263031", 100: "#2C393B", 200: "#3D4F52", 300: "#4F666A" },
  stone: { 50: "#2B2B2B", 100: "#303030", 200: "#3A3A3A", 300: "#4D4D4A" },
  moss: { 50: "#243026", 100: "#293A2C", 200: "#3A5240", 300: "#4C6B53" },
  amber: { 50: "#332B19", 100: "#3F341C", 200: "#5A4A26", 300: "#786230" },
  brick: { 50: "#38252A", 100: "#452A2F", 200: "#633940", 300: "#7F4750" },
};

/** Dark-mode text for the solid steps. */
const darkText = {
  teal: { 500: "#8DB6BB", 600: "#9CC3C8", 700: "#B4D3D7", 800: "#C6DEE1", 900: "#DDECED" },
  stone: { 500: "#A8A8A2", 600: "#B6B6B0", 700: "#D2D2CD", 800: "#E4E4E0", 900: "#F2F2EF" },
  moss: { 500: "#8DBE95", 600: "#9FCBA6", 700: "#B0D6B6", 800: "#C6E2CA", 900: "#DEEFE0" },
  amber: { 500: "#DDB455", 600: "#E3BF6B", 700: "#EACB83", 800: "#F0D8A2", 900: "#F6E6C6" },
  brick: { 500: "#F08C96", 600: "#F39AA3", 700: "#F6ADB4", 800: "#F8C4C9", 900: "#FBDCDF" },
};

/** Named roles: [light, dark]. Components use these before reaching for a ramp step. */
const roles = {
  canvas: ["#F6F6F4", "#1A1A1A"],
  surface: ["#FFFFFF", "#232323"],
  sunken: ["#EDEDEA", "#2B2B2B"],
  /** The frame around the workspace, behind the sidebar. */
  frame: ["#EDEDEA", "#141414"],
  line: ["#DBDBD6", "#3A3A3A"],
  "line-strong": ["#C6C6C0", "#4D4D4A"],
  ink: ["#354649", "#F2F2EF"],
  "ink-soft": ["#47504F", "#D2D2CD"],
  muted: ["#5C5C58", "#A8A8A2"],
  action: ["#354649", "#F2F2EF"],
  "action-hover": ["#2A383A", "#FFFFFF"],
  "on-action": ["#FFFFFF", "#141414"],
  accent: ["#2E5F66", "#9CC3C8"],
  "accent-hover": ["#264F55", "#C6DEE1"],
  "accent-soft": ["#ECEDEA", "#2F3232"],
  "accent-line": ["#CDD2D0", "#454B4B"],
  "on-accent": ["#FFFFFF", "#141414"],
  signal: ["#FF531A", "#FF531A"],
  "signal-hover": ["#F2480F", "#FF6B3D"],
  /** Orange as text: the deep step on paper, a lighter one on ink. */
  "signal-text": ["#C23000", "#FF9068"],
  "signal-soft": ["#FFE9E1", "#40271D"],
  "on-signal": ["#141414", "#141414"],
  /** A deep teal panel, the same in both modes. Always paired with `theme-dark`, so the roles on it are the dark ones. */
  night: ["#2A383A", "#2A383A"],
};

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

const declare = (mode) => {
  const dark = mode === "dark";
  const out = {};
  const put = (name, hex) => {
    out[`--rgb-${name}`] = channels(hex);
    out[`--color-${name}`] = hex;
  };
  for (const [name, [light, night]] of Object.entries(roles)) put(name, dark ? night : light);
  for (const [name, ramp] of Object.entries(fixed)) {
    for (const [step, hex] of Object.entries(ramp)) {
      const tint = dark ? darkTints[name][step] : undefined;
      const text = dark ? darkText[name][step] : undefined;
      out[`--rgb-${name}-${step}`] = channels(tint ?? hex);
      if (text || darkText[name][step]) out[`--rgb-text-${name}-${step}`] = channels(text ?? hex);
      // Inline styles and charts draw lines and text, so they get the readable version.
      out[`--color-${name}-${step}`] = text ?? tint ?? hex;
    }
  }
  return out;
};

export const lightVariables = declare("light");
export const darkVariables = declare("dark");

const v = (name) => `rgb(var(--rgb-${name}) / <alpha-value>)`;
const roleClasses = Object.fromEntries(Object.keys(roles).map((name) => [name, v(name)]));
const rampClasses = (pick) =>
  Object.fromEntries(
    Object.entries(fixed).map(([name, ramp]) => [
      name,
      Object.fromEntries(Object.entries(ramp).map(([step, hex]) => [step, pick(name, step, hex)])),
    ]),
  );

/** Backgrounds, borders, rings. */
export const colors = { ...roleClasses, ...rampClasses((name, step) => v(`${name}-${step}`)) };

/** Text: pale steps never change (they sit on dark panels), deep steps turn light in dark mode. */
export const textColors = {
  ...roleClasses,
  ...rampClasses((name, step, hex) => (darkText[name][step] ? v(`text-${name}-${step}`) : hex)),
};
