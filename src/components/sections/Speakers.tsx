import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { Sparkle, SparkleOutline } from "@/components/art/Motifs";
import { speakers } from "@/lib/site";

/**
 * The line-up.
 *
 * Rebuilt from four flat PNGs that had the names painted into the pixels at
 * 187 × 394 — unreadable to a screen reader, untranslatable, uneditable, and
 * blurry on any modern display. Names, roles and organisations are live text
 * now, driven by `speakers` in lib/site.
 *
 * Those four files held only two distinct photographs between them, so cards
 * without a portrait render a monogram in the same frame rather than repeating
 * a face under a different name. Add a `portrait` path and the photo takes
 * over with no layout change.
 */

const TINTS: Record<string, { block: string; ink: string }> = {
  magenta: { block: "bg-magenta", ink: "text-white" },
  orange: { block: "bg-orange", ink: "text-ink" },
  teal: { block: "bg-teal", ink: "text-ink" },
  lime: { block: "bg-lime", ink: "text-ink" },
};

export default function Speakers() {
  return (
    <section
      id="speakers"
      aria-labelledby="speakers-heading"
      className="relative overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 text-white/[0.08] grid-field" />
      <SparkleOutline
        aria-hidden
        className="pointer-events-none absolute bottom-16 left-10 hidden w-16 text-white lg:block animate-drift"
        width={0.08}
      />
  <SparkleOutline
        aria-hidden
        className="pointer-events-none absolute top-32 right-25 hidden w-16 text-white lg:block animate-drift"
        width={0.08}
      />
      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal from="up">
              <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-white/55">
                <Sparkle aria-hidden className="w-3 text-yellow" />
                Speakers
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="The voices shaping you."
              className="mt-6 block max-w-[12ch] font-display font-medium text-giant"
            />
          </div>
          <Reveal from="up" delay={120} className="lg:col-span-5">
            <p className="max-w-md font-text text-lead text-white/75">
              Engineers, founders and designers who have shipped the work — here
              to answer the question you actually came with.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {speakers.map((speaker, i) => {
            const tint = TINTS[speaker.tint] ?? TINTS.magenta;
            return (
              <Reveal key={speaker.name} from="up" delay={i * 90} as="li">
                <article className="group h-full">
                  <div
                    className={`${tint.block} relative aspect-[3/4] overflow-hidden`}
                  >
                    {speaker.portrait ? (
                      <Image
                        src={speaker.portrait}
                        alt=""
                        width={187}
                        height={278}
                        sizes="(max-width: 1024px) 45vw, 20rem"
                        /* The photograph as shot — no duotone. The colour
                           block underneath is still what a monogram card shows,
                           and what sits here until this loads. */
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className={`${tint.ink} absolute inset-0 grid place-items-center font-display text-[7rem] font-medium leading-none opacity-30`}
                      >
                        {speaker.name.charAt(0)}
                      </span>
                    )}
                  </div>

                  <div className="pt-4">
                    <h3 className="font-display text-xl font-medium leading-tight sm:text-2xl">
                      {speaker.name}
                    </h3>
                    <p className="mt-1 font-text text-sm text-white/70">
                      {speaker.role}
                    </p>
                    <p className="font-text text-sm font-bold text-white/65">
                      {speaker.org}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal from="up" delay={120}>
          <p className="mt-10 font-text text-sm text-white/65">
            Full line-up announced closer to the date.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
