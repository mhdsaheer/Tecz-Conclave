import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import Marquee from "@/components/motion/Marquee";
import { Sunburst, Sparkle } from "@/components/art/Motifs";
import { event } from "@/lib/site";

/**
 * The closing ask.
 *
 * Loudest colour on the page, held back until here so it lands: orange ground,
 * ink type, the figure returning at the right edge to bookend the hero. The
 * ticker along the bottom carries the same words as the one under the hero, so
 * the page closes on the note it opened with.
 */
export default function Cta() {
  return (
    <section
      id="register"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-orange text-ink"
    >
      <div aria-hidden className="absolute inset-0 text-ink/[0.09] grid-field" />
      <Sunburst
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-24 w-[30rem] text-white/25 animate-spin-slow"
      />
      <div className="relative mx-auto grid max-w-[85rem] grid-cols-1 items-center gap-10 px-5 pb-32 pt-24 sm:px-8 sm:pb-36 sm:pt-32 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <Reveal from="up">
            <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-ink">
              <Sparkle aria-hidden className="w-3 text-white" />
              {event.dateLabel} · {event.venue}
            </p>
          </Reveal>

          <Reveal from="up" delay={80}>
            <h2
              id="cta-heading"
              className="mt-5 max-w-[11ch] font-display font-medium text-mega"
            >
              Take the seat.
            </h2>
          </Reveal>

          <Reveal from="up" delay={160}>
            <p className="mt-7 max-w-md font-text text-lead text-ink/80">
              Free entry, limited room. Register once and your pass arrives
              straight away.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-ink px-9 py-5 font-text text-sm font-extrabold uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="relative z-10">Register free</span>
                <span
                  aria-hidden
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 bg-magenta transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
              </Link>

              <a
                href={event.phoneHref}
                className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-ink px-8 py-5 font-text text-sm font-extrabold uppercase tracking-[0.16em] transition-colors hover:bg-ink hover:text-white"
              >
                {event.phone}
              </a>
            </div>
          </Reveal>
        </div>

        {/* The figure returns, mirrored, to close the loop the hero opened. */}
        <div
          aria-hidden
          className="pointer-events-none relative lg:col-span-5 lg:-mb-36 lg:self-end"
        >
          <Image
            src="/images/about-character.png"
            alt=""
            width={477}
            height={523}
            sizes="(max-width: 1024px) 60vw, 28rem"
            className="mx-auto h-auto w-[60%] -scale-x-100 drop-shadow-[0_28px_60px_rgba(10,5,16,0.35)] lg:w-full"
          />
        </div>
      </div>

      {/* Closing ticker, mirroring the one beneath the hero. */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="-mx-[6vw] w-[112vw] rotate-1 border-y-2 border-ink bg-ink py-3">
          <Marquee speed={38} reverse>
            {[
              "Register free",
              event.dateLabel,
              event.venue,
              "Learn what AI can't replace",
              event.hashtag,
            ].map((word, i) => (
              <span key={`${word}-${i}`} className="flex items-center">
                <span className="px-6 font-text text-sm font-extrabold uppercase tracking-[0.14em] text-white sm:text-base">
                  {word}
                </span>
                <Sparkle className="w-3 shrink-0 text-yellow" />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
