import localFont from "next/font/local";
import { Outfit, Playfair_Display } from "next/font/google";

/**
 * TYPE SYSTEM — two roles, two tokens.
 *
 *   font-display  → big expressive moments (hero, section titles, numerals)
 *   font-text     → body copy, nav, buttons, labels, UI
 *
 * Each loader publishes a `--font-*-src` variable; globals.css maps those onto
 * the `--font-display` / `--font-text` theme tokens that generate the Tailwind
 * utilities. The indirection matters: writing `--font-display` here would put
 * next/font's class and Tailwind's `:root` block at equal specificity, leaving
 * the winner up to stylesheet order. Nothing in the app names a typeface
 * directly, so swapping a face is a single edit in this file.
 */

/**
 * DISPLAY — stand-in for Nicky Sans.
 *
 * Nicky Sans is the brand display face in the campaign deck, but no licensed
 * font files ship with this repo. Outfit is the stand-in: a geometric sans whose
 * round bowls and flat-cut terminals sit closest to the tecZ wordmark, and it is
 * variable, so all weights 100–900 arrive in one file.
 *
 * ── TO DROP IN THE REAL NICKY SANS ────────────────────────────────────────────
 * 1. Put the licensed files in `public/fonts/`, e.g.
 *      NickySans-Light.woff2  NickySans-Regular.woff2
 *      NickySans-Medium.woff2 NickySans-Bold.woff2
 * 2. Delete the `Outfit` import above and the `display` const below.
 * 3. Uncomment the block that follows. Nothing else in the codebase changes.
 *
 * export const display = localFont({
 *   src: [
 *     { path: "../../public/fonts/NickySans-Light.woff2",   weight: "300", style: "normal" },
 *     { path: "../../public/fonts/NickySans-Regular.woff2", weight: "400", style: "normal" },
 *     { path: "../../public/fonts/NickySans-Medium.woff2",  weight: "500", style: "normal" },
 *     { path: "../../public/fonts/NickySans-Bold.woff2",    weight: "700", style: "normal" },
 *   ],
 *   variable: "--font-display-src",
 *   display: "swap",
 *   preload: true,
 *   fallback: ["Outfit", "Segoe UI", "system-ui", "sans-serif"],
 * });
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

/**
 * TEXT — Cabinet Grotesk, self-hosted from the woff2 files already in the repo.
 *
 * These five files were sitting unused while the site pulled the same family
 * from the Fontshare CDN on every page load. Serving them through next/font
 * removes that third-party request, inlines the @font-face rules, and reserves
 * metric-matched space so text does not reflow when the font lands.
 */
/**
 * ACCENT — the leaflet's serif italic.
 *
 * The campaign leaflet sets a handful of phrases in a high-contrast serif
 * italic against the sans — "Ready to explore", "whole vibe", "November",
 * "this is your sign to pull up" — and that alternation is a good half of why
 * the piece reads the way it does. Neither face already loaded has a true
 * italic (Cabinet Grotesk ships upright only here), so the browser would
 * synthesise a slanted fake instead.
 *
 * Only the italic is pulled, at one weight, so the third family costs a single
 * extra file. If the leaflet treatment is dropped, delete this export, its
 * variable in layout.tsx and the --font-accent token in globals.css.
 */
export const accent = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-accent-src",
  display: "swap",
  style: ["italic"],
  weight: ["400", "500"],
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const text = localFont({
  src: [
    { path: "../../public/fonts/CabinetGrotesk-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/CabinetGrotesk-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/CabinetGrotesk-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/CabinetGrotesk-Extrabold.woff2", weight: "800", style: "normal" },
    { path: "../../public/fonts/CabinetGrotesk-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-text-src",
  display: "swap",
  preload: true,
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});
