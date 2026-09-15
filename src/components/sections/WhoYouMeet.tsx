import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { Sparkle, Sunburst } from "@/components/art/Motifs";
import { audiences } from "@/lib/site";

/**
 * Who is in the room.
 *
 * Four flat colour panels of unequal height, offset against each other, rather
 * than a row of equal rounded cards — the deck blocks colour, it does not float
 * boxes. The numeral is set large enough to work as a graphic element, which is
 * what keeps four short paragraphs from reading as a table.
 */

const TINTS: Record<string, string> = {
  purple: "bg-purple text-white",
  magenta: "bg-magenta text-ink",
  teal: "bg-teal text-ink",
  orange: "bg-orange text-ink",
};

export default function WhoYouMeet() {
  return (
    <section
      id="who"
      aria-labelledby="who-heading"
      className="relative overflow-hidden bg-paper py-24 text-on-paper sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 text-on-paper/[0.07] grid-field" />
      <Sunburst
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-44 w-[24rem] text-magenta/20 animate-spin-slow"
      />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <Reveal from="up">
          <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-on-paper-dim">
            <Sparkle aria-hidden className="w-3 text-purple" />
            Who you&apos;ll meet
          </p>
        </Reveal>

        <SplitText
          as="h2"
          text="The people worth the trip."
          className="mt-6 block max-w-[12ch] font-display font-medium text-giant"
        />

        <ul className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item, i) => (
            <Reveal
              key={item.title}
              from="up"
              delay={i * 90}
              as="li"
              /* Alternating offset gives the row a printed, hand-set rhythm
                 instead of four tops on one ruler line. */
              className={i % 2 === 1 ? "lg:mt-10" : ""}
            >
              <div
                className={`${TINTS[item.tint]} flex h-full flex-col justify-between p-7 transition-transform duration-500 hover:-translate-y-1.5 sm:p-8`}
              >
                <span
                  aria-hidden
                  className="font-display text-5xl font-medium leading-none tabular-nums opacity-45"
                >
                  0{i + 1}
                </span>
                <div className="mt-12">
                  <h3 className="font-display text-2xl font-medium leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-text text-[0.95rem] leading-relaxed opacity-85">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
