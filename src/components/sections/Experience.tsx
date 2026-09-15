import Marquee from "@/components/motion/Marquee";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { Sunburst, Sparkle, SparkleOutline } from "@/components/art/Motifs";
import { domains, gains } from "@/lib/site";

/**
 * What is actually on the floor: the domains covered, and what you walk out
 * with.
 *
 * The domain list runs as two marquees pulling in opposite directions. It is
 * the same list the printed poster carries down its left edge, and set in
 * motion it does the work eight identical cards in a grid were doing badly —
 * eight cards say "here is a list", two moving rows say "there is more here
 * than fits".
 *
 * Both rows are also scrollable, so the full list is reachable when the
 * animation is stopped for reduced motion.
 */
export default function Experience() {
  const half = Math.ceil(domains.length / 2);
  const rows = [domains.slice(0, half), domains.slice(half)];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-purple py-24 text-white sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 text-white/[0.09] grid-field" />
      <Sunburst
        aria-hidden
        className="pointer-events-none absolute -right-65 -top-30 w-[30rem] text-violet/40 animate-spin-slower"
      />
      <SparkleOutline
        aria-hidden
        className="pointer-events-none absolute right-8 bottom-16 hidden w-20 text-yellow lg:block animate-drift"
        width={0.08}
      />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <Reveal from="up">
          <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-white/80">
            <Sparkle aria-hidden className="w-3 text-yellow" />
            The experience
          </p>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <SplitText
            as="h2"
            text="Everything TecZ puts in front of you."
            className="block max-w-[13ch] font-display font-medium text-giant lg:col-span-7"
          />
          <Reveal from="up" delay={120} className="lg:col-span-5">
            <p className="max-w-md font-text text-lead text-white/80">
              Keynotes, live demos, mentor sessions and open conversation with
              the people hiring — across every domain the academy teaches.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Domains, full bleed. */}
      <div className="relative mt-16 space-y-4 sm:mt-20">
        {rows.map((row, i) => (
          <Marquee key={i} speed={i === 0 ? 52 : 64} reverse={i === 1} className="edge-fade-x">
            {row.map((domain) => (
              <span key={domain} className="flex items-center">
                <span className="whitespace-nowrap px-5 font-display text-[clamp(1.75rem,5.5vw,3.5rem)] font-medium leading-none tracking-[-0.03em] text-white/90 sm:px-8">
                  {domain}
                </span>
                <Sparkle aria-hidden className="w-5 shrink-0 text-yellow sm:w-7" />
              </span>
            ))}
          </Marquee>
        ))}
      </div>

      <div className="relative mx-auto mt-20 max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Reveal from="up" className="md:col-span-1">
            <div className="flex h-full flex-col justify-between bg-yellow p-7 text-ink sm:p-8">
              <p className="font-text text-[0.68rem] font-bold uppercase tracking-[0.2em] opacity-70">
                Who can participate
              </p>
              <p className="mt-8 font-display text-2xl font-medium leading-tight sm:text-3xl">
                Plus Two, degree, engineering, BCA, BSc, BCom and fresh
                graduates.
              </p>
              <p className="mt-6 font-text text-sm font-bold uppercase tracking-[0.12em]">
                No tech background needed
              </p>
            </div>
          </Reveal>

          <Reveal from="up" delay={110} className="md:col-span-2">
            <div className="flex h-full flex-col justify-between bg-white/90 p-7 text-on-paper sm:p-8">
              <p className="font-text text-[0.68rem] font-bold uppercase tracking-[0.2em] text-on-paper-dim">
                What you leave with
              </p>
              <ul className="mt-8 divide-y divide-ink/10">
                {gains.map((gain, i) => (
                  <li
                    key={gain}
                    className="flex items-center gap-5 py-5 first:pt-0 last:pb-0"
                  >
                    <span className="font-display text-lg font-medium tabular-nums text-magenta">
                      0{i + 1}
                    </span>
                    <span className="font-display text-xl font-medium leading-tight sm:text-2xl">
                      {gain}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
