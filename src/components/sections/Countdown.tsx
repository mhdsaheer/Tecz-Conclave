"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { event } from "@/lib/site";
import { Sparkle } from "@/components/art/Motifs";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function remaining(target: number): Parts {
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

/**
 * The four units, cut as one interlocking puzzle.
 *
 * Drawn as four paths in a single 100 × 100 box rather than four clipped
 * boxes, because a jigsaw tab has to cross the seam into its neighbour and a
 * clip-path cannot paint outside its own element's border box — separate
 * tiles can sit beside each other but never lock together. In one coordinate
 * system each tab can be written as the exact reverse of the notch it fills,
 * so the four shapes mate with no gap and no overlap: A's right tab is B's
 * left notch, A's bottom tab is C's top notch, and so on down.
 *
 * `at` is the piece's quadrant origin as a percentage, which is where the
 * number rides over the top.
 */
const PIECES = [
  {
    label: "Days",
    fill: "var(--color-magenta)",
    ink: "text-white",
    at: { left: "0%", top: "0%" },
    d: "M0 0 L50 0 L50 16 C64 11 64 39 50 34 L50 50 L34 50 C39 64 11 64 16 50 L0 50 Z",
  },
  {
    label: "Hours",
    fill: "var(--color-orange)",
    ink: "text-ink",
    at: { left: "50%", top: "0%" },
    d: "M50 0 L100 0 L100 50 L84 50 C89 64 61 64 66 50 L50 50 L50 34 C64 39 64 11 50 16 L50 0 Z",
  },
  {
    label: "Minutes",
    fill: "var(--color-teal)",
    ink: "text-ink",
    at: { left: "0%", top: "50%" },
    d: "M0 50 L16 50 C11 64 39 64 34 50 L50 50 L50 66 C64 61 64 89 50 84 L50 100 L0 100 Z",
  },
  {
    label: "Seconds",
    fill: "var(--color-yellow)",
    ink: "text-ink",
    at: { left: "50%", top: "50%" },
    d: "M50 50 L66 50 C61 64 89 64 84 50 L100 50 L100 100 L50 100 L50 84 C64 89 64 61 50 66 L50 50 Z",
  },
] as const;

/**
 * The poster's little hooked arrow, pointing from the kicker down into the
 * date. One-off, so it stays here rather than joining the shared marks in
 * Motifs — nothing else on the site asks for it.
 */
function CurveArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden focusable="false">
      <path
        d="M3.2 2.4C3.2 11 6.6 16.6 15.4 18.6"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M10.2 17.4 L16.4 18.9 L14.6 12.8"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Countdown to the doors opening, laid out after the campaign poster: a deep
 * indigo-to-violet field, the units cut as interlocking puzzle pieces down one
 * side, and the date stacked as display type with the day picked out on a
 * magenta bar.
 *
 * The clock starts at nothing and fills in after mount. Server and client sit
 * in different time zones and the server's HTML is cached besides, so any
 * countdown rendered during SSR is both a hydration mismatch and, briefly,
 * wrong. The units are marked aria-hidden and a single quiet line carries the
 * real message, so assistive tech is not read a ticking seconds counter.
 */
export default function Countdown({ targetDate = event.startsAt }: { targetDate?: string }) {
  const target = new Date(targetDate).getTime();
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    setParts(remaining(target));
    const id = setInterval(() => setParts(remaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const started = parts !== null;
  const isOver =
    started && !parts.days && !parts.hours && !parts.minutes && !parts.seconds;

  const values = [parts?.days, parts?.hours, parts?.minutes, parts?.seconds];

  // "01 October 2026" → "01 October" over "2026", the way the poster stacks a
  // date. Split off the last word rather than assuming three, so a reworded
  // label in site.ts still lands on two lines instead of throwing.
  const words = event.dateLabel.split(" ");
  const year = words.length > 1 ? words[words.length - 1] : "";
  const dayMonth = words.length > 1 ? words.slice(0, -1).join(" ") : event.dateLabel;

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="deep-field relative overflow-hidden py-20 text-white sm:py-24"
    >
      <div aria-hidden className="absolute inset-0 text-white/[0.07] grid-field" />

      {/*
        The campaign's six-point star, bleeding off the right edge.

        Served from a 1200px WebP rather than the 7853 × 8188 PNG it was drawn
        as: that original is 1.15 MB on disk and 245 MB once decoded, and the
        optimizer decodes it in full for every width it is asked for. At the
        size this ever renders, 1200px is already 2x, and the same artwork
        costs 41 KB and 5.7 MB decoded.

        The PNG's own canvas clips the star's right point, which is why this
        composition works — the truncated side is the one that runs off the
        section. Keep the bleed if the width changes.
      */}
      <Image
        src="/images/star-gradient.webp"
        alt=""
        aria-hidden
        width={1200}
        height={1251}
        sizes="34rem"
        className="pointer-events-none absolute -right-57 top-100 hidden h-auto w-[32rem] -translate-y-1/2 lg:block"
      />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/*
            Type first in the DOM — it carries the heading the section is
            labelled by — and placed into the right-hand columns on desktop, so
            the puzzle reads as the poster's left-hand block without the
            reading order following the picture.
          */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-white/70">
              <CurveArrow className="w-6 shrink-0 text-magenta" />
              Doors open in
            </p>

            <h2
              id="countdown-heading"
              className="relative mt-5 font-display font-medium text-giant"
            >
              <Sparkle
                aria-hidden
                className="pointer-events-none absolute -left-5 top-2 w-4 text-white/70 sm:-left-8 sm:w-6"
              />
              <span className="block">{dayMonth}</span>
              <span className="relative inline-block">
                {year}
                <span className="text-magenta">.</span>
                <Sparkle
                  aria-hidden
                  className="pointer-events-none absolute -right-7 -top-2 w-5 text-yellow sm:-right-10 sm:w-7"
                />
              </span>
            </h2>

            <p className="mt-6 max-w-md font-text text-lead text-white/75">
              {event.timeLabel} · {event.venue}, {event.city}
            </p>

            {/* The poster picks the weekday out on a block of flat magenta. */}
            <p className="mt-6 inline-block bg-magenta px-5 py-2 font-display text-loud font-medium text-white">
              {event.dayLabel}
            </p>

            <div>
              <Link href="/register" className="group mt-9 inline-flex items-stretch gap-2">
                <span className="flex items-center border-2 border-white px-7 py-4 font-text text-[0.78rem] font-extrabold uppercase tracking-[0.16em] transition-colors group-hover:bg-white group-hover:text-ink">
                  Get your pass
                </span>
                <span
                  aria-hidden
                  className="flex w-14 items-center justify-center border-2 border-white text-lg transition-colors group-hover:border-magenta group-hover:bg-magenta"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            {/*
              A container query rather than viewport units: the numerals are
              sized against the puzzle's own width, so they hold their
              proportion inside the piece whether the block is 20rem on a phone
              or 26rem beside the type.
            */}
            <div className="@container relative mx-auto aspect-square w-full max-w-[26rem] lg:mx-0">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                aria-hidden
                focusable="false"
              >
                {PIECES.map((piece) => (
                  <path
                    key={piece.label}
                    d={piece.d}
                    fill={piece.fill}
                    // Straddles the seam, so the cut reads as a cut and the
                    // ground cannot show through as an antialiasing hairline.
                    stroke="var(--color-ink)"
                    strokeOpacity={0.3}
                    strokeWidth={0.9}
                  />
                ))}
              </svg>

              <div aria-hidden className="absolute inset-0">
                {PIECES.map((piece, i) => (
                  <div
                    key={piece.label}
                    style={piece.at}
                    className={`absolute flex h-1/2 w-1/2 flex-col items-center justify-center ${piece.ink}`}
                  >
                    <span className="font-display text-[17cqw] font-medium leading-none tabular-nums tracking-[-0.04em]">
                      {started ? String(values[i]).padStart(2, "0") : "––"}
                    </span>
                    <span className="mt-[3cqw] font-text text-[3.4cqw] font-bold uppercase tracking-[0.2em] opacity-75">
                      {piece.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* The countdown in words, announced once instead of every second. */}
        <p className="sr-only">
          {isOver
            ? `${event.name} is under way.`
            : started
              ? `${parts.days} days until ${event.name} on ${event.dateLabel}.`
              : `${event.name} takes place on ${event.dateLabel}.`}
        </p>
      </div>
    </section>
  );
}
