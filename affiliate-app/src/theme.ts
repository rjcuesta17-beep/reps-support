/**
 * Project X — brand theme.
 *
 * Anchored on the brand's violet accent (#7C3AED, the same accent used on the
 * Reps / Project X support site) over a deep near-black athletic background.
 * Tweak these tokens to match the exact site palette once available.
 */

export const colors = {
  // Surfaces
  bg: "#0B0B0F", // app background — near-black
  bgElevated: "#141419", // cards / sheets
  bgInput: "#1C1C24",
  border: "#26262F",
  borderStrong: "#33333F",

  // Brand
  accent: "#7C3AED", // violet
  accentSoft: "#9F67FF",
  accentMuted: "rgba(124, 58, 237, 0.14)",

  // Accent gradient endpoints (violet -> electric indigo)
  gradientA: "#7C3AED",
  gradientB: "#5B21B6",

  // Feedback
  success: "#22C55E",
  successMuted: "rgba(34, 197, 94, 0.14)",
  warning: "#F59E0B",
  danger: "#EF4444",

  // Text
  text: "#F5F5F7",
  textMuted: "#A1A1AA",
  textFaint: "#6B6B76",
  onAccent: "#FFFFFF",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 40,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const font = {
  // System stack keeps the bundle tiny and reads native on iOS/Android.
  display: 42,
  h1: 28,
  h2: 22,
  h3: 18,
  body: 15,
  small: 13,
  tiny: 11,
} as const;

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
} as const;
