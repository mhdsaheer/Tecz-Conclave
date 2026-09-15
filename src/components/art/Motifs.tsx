/**
 * The campaign's graphic vocabulary, rebuilt as live SVG.
 *
 * The deck leans on five marks: a radiating sunburst, a four-point sparkle, a
 * six-point star, a jagged comic burst, and a long looping ribbon. They shipped
 * here as PNGs — `star-gradient.png` alone was 1.2 MB, `orange.png` 1.3 MB at
 * 4683 × 30930 — which meant they could not be recoloured per section, could not
 * animate, and cost more than the rest of the page combined.
 *
 * Drawn as geometry instead, each one is a few hundred bytes, takes any brand
 * colour through `currentColor`, and can be stroked, spun or scroll-drawn.
 *
 * Every mark is decorative, so each carries aria-hidden and is kept out of the
 * accessibility tree.
 */

type MarkProps = {
  className?: string;
  style?: React.CSSProperties;
};

/* ── Radiating sunburst ─────────────────────────────────────────────────────
   The mark on the event arch and stage backdrop. Rays widen toward the tip,
   which is what separates it from a generic asterisk. */
function sunburstPath(rays = 20, inner = 0.24, outer = 1, innerSpread = 0.06, outerSpread = 0.26) {
  const step = (Math.PI * 2) / rays;
  const d: string[] = [];
  for (let i = 0; i < rays; i++) {
    const a = i * step - Math.PI / 2;
    const ia = step * innerSpread;
    const oa = step * outerSpread;
    const pt = (r: number, ang: number) =>
      `${(Math.cos(ang) * r).toFixed(4)} ${(Math.sin(ang) * r).toFixed(4)}`;
    d.push(
      `M${pt(inner, a - ia)}L${pt(outer, a - oa)}L${pt(outer, a + oa)}L${pt(inner, a + ia)}Z`
    );
  }
  return d.join("");
}

const SUNBURST_D = sunburstPath();

export function Sunburst({ className, style }: MarkProps) {
  return (
    <svg viewBox="-1.05 -1.05 2.1 2.1" className={className} style={style} aria-hidden focusable="false">
      <path d={SUNBURST_D} fill="currentColor" />
      <circle r="0.24" fill="currentColor" />
    </svg>
  );
}

/* ── Four-point sparkle ─────────────────────────────────────────────────────
   The small punctuation mark scattered across the posters. Concave arms, so it
   reads as a glint rather than a plus sign. */
const SPARKLE_D =
  "M0-1C.1-.28.28-.1 1 0 .28.1.1.28 0 1-.1.28-.28.1-1 0-.28-.1-.1-.28 0-1Z";

export function Sparkle({ className, style }: MarkProps) {
  return (
    <svg viewBox="-1.1 -1.1 2.2 2.2" className={className} style={style} aria-hidden focusable="false">
      <path d={SPARKLE_D} fill="currentColor" />
    </svg>
  );
}

export function SparkleOutline({ className, style, width = 0.045 }: MarkProps & { width?: number }) {
  return (
    <svg viewBox="-1.1 -1.1 2.2 2.2" className={className} style={style} aria-hidden focusable="false">
      <path
        d={SPARKLE_D}
        fill="none"
        stroke="currentColor"
        strokeWidth={width}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Six-point star ─────────────────────────────────────────────────────────
   The vector of `star-gradient.png`: 7853 × 8188 and 1.2 MB as a raster, a few
   hundred bytes here.

   Two things throw this shape off if you are not careful. An autotracer
   approximates the six cusps with beziers and rounds them; and the rebuild
   that stood here drew each side as a quadratic pulled to a 0.3 waist, which
   is a far deeper bite than the artwork takes. Measured off the PNG's own
   alpha mask, the sides are circular arcs and the waist sits at 0.49 of the
   point radius.

   So it is rebuilt as geometry rather than traced: six points 60° apart joined
   by arcs of 1.06 × the half-chord between them, bulging inward. Fitted back
   against that mask it holds within 1% of the original radius everywhere the
   artwork is not clipped by its own canvas.

   The gradient is the artwork's too, sampled off the raster — a plain linear
   sweep (residual 0.36/255, so it really is linear), #ff5425 → #962664 along
   the −154° axis it was drawn on. Artwork values, not palette tokens: this
   mark is a reproduction, and re-tinting it to the deck's register is what
   made the earlier version stop looking like the thing it replaced. */
const SIX_STAR_ARC = 1.06;

function sixStarPath(points = 6, arcRatio = SIX_STAR_ARC) {
  const step = (Math.PI * 2) / points;
  // An arc spanning the chord needs a radius of at least half of it; the ratio
  // is how much slack past that, and it is what sets how sharp the cusps read.
  const r = (Math.sin(step / 2) * arcRatio).toFixed(4);
  const p = (i: number) => {
    const a = (i % points) * step - Math.PI / 2;
    return `${Math.cos(a).toFixed(4)} ${Math.sin(a).toFixed(4)}`;
  };
  let d = `M${p(0)}`;
  for (let i = 1; i <= points; i++) d += `A${r} ${r} 0 0 0 ${p(i)}`;
  return `${d}Z`;
}

const SIX_STAR_D = sixStarPath();

export function SixStar({ className, style }: MarkProps) {
  return (
    <svg viewBox="-1.05 -1.05 2.1 2.1" className={className} style={style} aria-hidden focusable="false">
      <defs>
        {/* userSpaceOnUse so the sweep keeps the artwork's own angle rather
            than shearing with the element's aspect ratio. */}
        <linearGradient
          id="tecz-sixstar"
          gradientUnits="userSpaceOnUse"
          x1="-0.9"
          y1="-0.436"
          x2="0.9"
          y2="0.436"
        >
          <stop offset="0%" stopColor="#ff5425" />
          <stop offset="100%" stopColor="#962664" />
        </linearGradient>
      </defs>
      <path d={SIX_STAR_D} fill="url(#tecz-sixstar)" />
    </svg>
  );
}

/* ── Halftone ───────────────────────────────────────────────────────────────
   A printed screen: a square grid of dots that grows across the diagonal, so
   one corner reads as solid and the opposite one nearly disappears.

   It is the only mark here that is a field rather than a figure, which is why
   it can sit large behind a row of logos without becoming the thing you look
   at. Point the dense corner off the page and what is left over the content is
   the sparse end.

   The dot never quite fills its cell — the largest radius stays under half the
   spacing — so the screen keeps its grid even where it is heaviest, instead of
   closing into a solid block. */
const HALFTONE = { cells: 7, min: 0.04, max: 0.155 };

function halftonePath({ cells, min, max }: typeof HALFTONE) {
  const step = 2 / (cells - 1);
  const d: string[] = [];
  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      const x = -1 + col * step;
      const y = -1 + row * step;
      // Distance along the diagonal, 0 at the top-left cell and 1 at the
      // bottom-right one, which is what puts the heavy end in one corner
      // rather than at the centre.
      const t = (col + row) / (2 * (cells - 1));
      const r = (min + t * (max - min)).toFixed(4);
      const cx = x.toFixed(4);
      d.push(
        `M${cx} ${(y - Number(r)).toFixed(4)}A${r} ${r} 0 1 1 ${cx} ${(y + Number(r)).toFixed(4)}A${r} ${r} 0 1 1 ${cx} ${(y - Number(r)).toFixed(4)}Z`
      );
    }
  }
  return d.join("");
}

const HALFTONE_D = halftonePath(HALFTONE);

export function Halftone({ className, style }: MarkProps) {
  return (
    <svg viewBox="-1.17 -1.17 2.34 2.34" className={className} style={style} aria-hidden focusable="false">
      <path d={HALFTONE_D} fill="currentColor" />
    </svg>
  );
}

/* ── Arc fan ────────────────────────────────────────────────────────────────
   Concentric bands struck from one corner — the flat printed device that fills
   a margin without ever entering the middle of it.

   Like the halftone, it is section furniture rather than a figure: the origin
   sits in a corner of the box, the bands run off two edges, and the part of the
   frame the content occupies is the part that stays empty. Where the halftone
   thins out by shrinking its dots, this one simply never reaches — which keeps
   it legible over a grid-field, since it shares no vocabulary with one.

   The origin is the bottom-left corner. Flip it with a CSS scale to hang it off
   any other corner, rather than keeping four variants of one geometry.

   The SVG clips to its own box, so the radii deliberately run past 1: the
   outermost band is the one that bleeds off the far edge instead of closing
   into a visible arc. */
const ARC_RADII = [0.3, 0.49, 0.68, 0.87, 1.06];

export function ArcFan({
  className,
  style,
  strokeWidth = 0.1,
}: MarkProps & { strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 1 1" className={className} style={style} aria-hidden focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={strokeWidth}>
        {ARC_RADII.map((r) => (
          <circle key={r} cx="0" cy="1" r={r} />
        ))}
      </g>
    </svg>
  );
}

/* ── Comic burst ────────────────────────────────────────────────────────────
   The jagged white flash behind the Malayalam headline. Point radii alternate
   on a fixed sequence rather than at random, so it renders identically on the
   server and the client. */
const BURST_STEPS = [1, 0.46, 0.88, 0.4, 1, 0.44, 0.8, 0.42, 0.94, 0.4, 0.86, 0.45];

function burstPath() {
  const n = BURST_STEPS.length;
  const step = (Math.PI * 2) / n;
  return (
    BURST_STEPS.map((r, i) => {
      const a = i * step - Math.PI / 2;
      return `${i === 0 ? "M" : "L"}${(Math.cos(a) * r).toFixed(4)} ${(Math.sin(a) * r).toFixed(4)}`;
    }).join("") + "Z"
  );
}

const BURST_D = burstPath();

export function Burst({ className, style }: MarkProps) {
  return (
    <svg viewBox="-1.05 -1.05 2.1 2.1" className={className} style={style} aria-hidden focusable="false">
      <path d={BURST_D} fill="currentColor" />
    </svg>
  );
}

/* ── Looping ribbon ─────────────────────────────────────────────────────────
   The orange thread that runs down the campaign artwork, and the one element
   that ties the whole page together as a single object rather than a stack of
   panels.

   It is a prolate cycloid: with b > a the curve overshoots itself once per
   turn, producing the coil's loops. Sampling it directly gives a curve that
   stays true through any number of turns, which hand-authored béziers would
   not. */
const RIBBON = { turns: 4, a: 58, b: 96, samples: 46 } as const;

function ribbonPath({ turns, a, b, samples }: typeof RIBBON) {
  const total = turns * samples;
  const pts: string[] = [];
  for (let i = 0; i <= total; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = -b * Math.cos(t);
    const y = a * t - b * Math.sin(t);
    pts.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `M${pts[0]}L${pts.slice(1).join("L")}`;
}

const RIBBON_D = ribbonPath(RIBBON);
/** Height the coil occupies, so callers can set a matching viewBox. */
const RIBBON_H = RIBBON.a * RIBBON.turns * Math.PI * 2;

export const ribbon = {
  d: RIBBON_D,
  width: RIBBON.b * 2,
  height: RIBBON_H,
  viewBox: `${-RIBBON.b - 14} ${-14} ${RIBBON.b * 2 + 28} ${RIBBON_H + 28}`,
};

export function Ribbon({
  className,
  style,
  strokeWidth = 17,
  pathRef,
}: MarkProps & { strokeWidth?: number; pathRef?: React.Ref<SVGPathElement> }) {
  return (
    <svg
      viewBox={ribbon.viewBox}
      className={className}
      style={style}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
    >
      <path
        ref={pathRef}
        d={ribbon.d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Squiggle ───────────────────────────────────────────────────────────────
   The white wave that runs along the top of the event arch. */
export function Squiggle({ className, style, strokeWidth = 10 }: MarkProps & { strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 400 60"
      className={className}
      style={style}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
    >
      <path
        d="M0 44C46 44 46 12 92 12S138 44 184 44s46-32 92-32 46 32 92 32 46-32 92-32"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
