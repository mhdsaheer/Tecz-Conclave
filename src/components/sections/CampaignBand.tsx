import Image from "next/image";
import Marquee from "@/components/motion/Marquee";
import Reveal from "@/components/motion/Reveal";
import { Sunburst, Sparkle, Squiggle } from "@/components/art/Motifs";
import { campaignLines } from "@/lib/site";

/**
 * The seam between the hero and the body of the page.
 *
 * Two jobs. The tilted ticker breaks the hero's bottom edge so the sections
 * read as one continuous surface rather than stacked panels — it is the
 * printed event banner, moving. Below it, the campaign's Malayalam headline
 * finally gets a field of its own at a size where it can actually be read.
 *
 * The whole band is magenta against the hero's purple: the deck's own move,
 * and the reason the page changes gear here rather than fading.
 */
export default function CampaignBand() {
  return (
    <section aria-labelledby="campaign-heading" className="relative">
      {/* ── Ticker ──────────────────────────────────────────────────────────
          The printed event banner, moving. Rotated and over-wide so its ends
          stay off-screen at every viewport, and straddling the boundary above
          so the hero and this panel read as one surface. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 -translate-y-1/2">
        <div className="pointer-events-auto -mx-[6vw] w-[112vw] -rotate-2 border-y-2 border-ink bg-yellow py-3">
          <Marquee speed={46}>
            {campaignLines.map((line) => (
              <span key={line.ml} className="flex items-center">
                <span className="px-6 font-text text-sm font-extrabold uppercase tracking-[0.14em] text-ink sm:text-base">
                  {line.en}
                </span>
                <Sunburst className="w-4 shrink-0 text-ink" />
              </span>
            ))}
          </Marquee>
        </div>
      </div>

      {/* ── Statement ───────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-magenta pb-24 pt-28 text-white sm:pb-28 sm:pt-32">
        <div aria-hidden className="absolute inset-0 text-white/[0.14] grid-field" />
        <Sunburst
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/2 w-[28rem] -translate-y-1/2 text-white/15 animate-spin-slower"
        />
        <Squiggle
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-6 h-10 w-full text-white/20"
        />

        <div className="relative mx-auto grid max-w-[85rem] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
          <Reveal from="scale" className="lg:col-span-6">
            <Image
              src="/images/enthina.png"
              alt="എന്തിനാ വെറുതെ പഠിക്കുന്നേ?"
              width={614}
              height={406}
              quality={88}
              sizes="(max-width: 1024px) 90vw, 40rem"
              className="h-auto w-full max-w-2xl -rotate-2 drop-shadow-[0_20px_45px_rgba(10,5,16,0.35)]"
            />
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal from="up" delay={120}>
              <p className="font-text text-xs font-bold uppercase tracking-[0.24em] text-white/85">
                The question behind the conclave
              </p>
              <h2
                id="campaign-heading"
                className="mt-4 max-w-[16ch] font-display font-medium text-giant"
              >
                Why study for nothing?
              </h2>
              <p className="mt-6 max-w-lg font-text text-lead text-white">
                Learn something a machine can&apos;t do for you. TecZ is a day
                spent finding out which of those skills is yours — and what it
                takes to get paid for it.
              </p>
            </Reveal>

            <Reveal from="up" delay={220}>
              <ul className="mt-9 flex flex-wrap gap-2.5">
                {campaignLines.slice(1).map((line) => (
                  <li
                    key={line.ml}
                    className="flex items-center gap-2 rounded-full border-2 border-white/45 px-4 py-2 font-text text-[0.78rem] font-bold uppercase tracking-[0.1em] text-white"
                  >
                    <Sparkle aria-hidden className="w-3 shrink-0 text-white" />
                    <span lang="ml" className="normal-case tracking-normal">
                      {line.ml}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
