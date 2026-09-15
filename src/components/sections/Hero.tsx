"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Sunburst, Sparkle, SparkleOutline } from "@/components/art/Motifs";

/**
 * Hero.
 *
 * Built around the campaign's own headline rather than a stock conference
 * photograph. Type carries the scale here and the artwork carries the
 * character â€” a deliberate choice, because the two supplied illustrations are
 * 614 Ã— 406 and 477 Ã— 523, too small to hold a full-bleed treatment without
 * going soft. Set large and layered instead, they stay crisp and the oversized
 * lettering does the shouting.
 *
 * Depth comes from five stacked planes: grid ground, spinning sunburst, the
 * headline, the figure, then loose marks in front. On a pointer device the
 * planes drift a few pixels against the cursor, which is what sells them as
 * separate layers rather than one flat picture.
 */
export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Fine pointers only: on touch there is no hover state to track, and
    // listening for pointermove there just burns battery mid-scroll.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      frame = 0;
      el.style.setProperty("--px", tx.toFixed(3));
      el.style.setProperty("--py", ty.toFixed(3));
    };

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={stage}
      className="relative isolate flex min-h-[calc(100svh+5rem)] flex-col justify-between overflow-hidden bg-purple pb-20 pt-28 text-white sm:pb-24 sm:pt-32"
      style={{ ["--px" as string]: 0, ["--py" as string]: 0 }}
    >
      {/* â”€â”€ Plane 1: ground â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div aria-hidden className="absolute inset-0 -z-30 text-white/[0.13] grid-field" />
      <div
        aria-hidden
        className="absolute inset-0 -z-30 bg-[radial-gradient(120%_85%_at_50%_0%,transparent_35%,rgba(10,5,16,0.55)_100%)]"
      />

      {/* â”€â”€ Plane 2: sunbursts â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Sunburst
        className="pointer-events-none absolute -right-[18%] -top-[14%] -z-20 w-[min(78vw,44rem)] text-magenta/70 animate-spin-slow sm:-right-[10%]"
        style={{
          translate: "calc(var(--px) * -18px) calc(var(--py) * -14px)",
        }}
      />

      {/* â”€â”€ Plane 3â€“5: the composition â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
          Asymmetric on purpose: type owns the left seven columns, artwork the
          right five, and the two overlap in the middle rather than sitting in
          tidy adjacent boxes. The lettering runs behind the figure, which is
          how the printed posters are built. */}
      <div className="relative mx-auto grid w-full max-w-[110rem] flex-1 grid-cols-12 items-center gap-y-10 px-5 sm:px-8 lg:px-12">
        <div className="relative z-20 col-span-12 lg:col-span-7">
          {/* The scale moment. */}
          <h1
            aria-label="Learn what AI can't replace"
            className="relative font-display font-medium text-mega"
          >
            <span style={{ ["--step-delay" as string]: "0ms" }} className="hero-headline block">
              Learn what
            </span>
            <span style={{ ["--step-delay" as string]: "90ms" }} className="hero-headline block">
              <span className="text-yellow">AI</span>{" "}
              can&apos;t
            </span>
            <span style={{ ["--step-delay" as string]: "180ms" }} className="hero-headline block">
              replace
              <SparkleOutline
                aria-hidden
                className="ml-3 inline-block w-[0.4em] align-[0.16em] text-white"
                width={0.08}
              />
            </span>
          </h1>

          {/* Meta + CTA */}
          <div
            style={{ ["--step-delay" as string]: "330ms" }}
            className="hero-step mt-9 flex flex-col gap-6 sm:mt-11 sm:flex-row sm:items-center"
          >
            <Link
              href="/register"
              className="group relative inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-5 font-text text-sm font-extrabold uppercase tracking-[0.16em] text-ink transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                Reserve your seat
              </span>
              <span
                aria-hidden
                className="relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
              >
                â†’
              </span>
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-magenta transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
            </Link>

            <p className="max-w-xs font-text text-[0.95rem] leading-relaxed text-white/75">
              Free to attend. Open to Plus Two, degree and engineering students â€”
              no tech background needed.
            </p>
          </div>
        </div>

        {/* Artwork column. Absolute from lg up so the lettering can run
            underneath it; a normal flow item below that, where there is no
            width to overlap into.

            The Malayalam campaign lockup used to sit here too and lost: at any
            size that cleared the figure's face it was unreadable, and at any
            size that read well it masked the face. It now has a band of its own
            directly below, where it can be the whole point. */}
        <div className="relative z-10 col-span-12 -mt-4 lg:absolute lg:inset-y-0 lg:right-30 lg:col-span-5 lg:mt-0 lg:w-[46%] lg:pointer-events-none">
          <div
            aria-hidden
            className="hero-step relative mx-auto w-[64%] max-w-[17rem] lg:absolute lg:-bottom-2 lg:-right-8 lg:mx-0 lg:w-[72%] lg:max-w-none xl:-right-12 xl:w-[78%]"
            /* `translate` is its own property, so the pointer drift composes
               with the entrance animation's `transform` instead of fighting it. */
            style={{
              ["--step-delay" as string]: "220ms",
              translate: "calc(var(--px) * 14px) calc(var(--py) * 9px)",
            }}
          >
            <Image
              src="/images/about-character.png"
              alt=""
              width={477}
              height={523}
              loading="eager"
              quality={88}
              sizes="(max-width: 1024px) 64vw, 28rem"
              className="h-auto w-full drop-shadow-[0_34px_70px_rgba(10,5,16,0.55)]"
            />
          </div>
        </div>
      </div>

      {/* Loose marks */}
      <Sparkle
        aria-hidden
        className="pointer-events-none absolute left-[4%] top-[30%] z-10 hidden w-8 text-yellow animate-drift xl:block"
      />
      <Sparkle
        aria-hidden
        className="pointer-events-none absolute right-[46%] top-[18%] z-10 hidden w-5 text-teal animate-drift lg:block"
        style={{ animationDelay: "1.4s" }}
      />
    </section>
  );
}
