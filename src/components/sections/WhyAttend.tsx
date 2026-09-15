"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { Sparkle } from "@/components/art/Motifs";
import { pillars } from "@/lib/site";

/**
 * The five reasons to turn up.
 *
 * An accordion rather than the tabbed panel this replaces, for two reasons:
 * the panel's illustration slot was showing the same stock photograph for all
 * five tabs, and a tab strip that becomes a vertical list on mobile is just an
 * accordion with extra steps. Here one row is open at a time and the open row
 * floods with its own brand colour, so the section reads as a stack of printed
 * blocks that shift as you move through them.
 *
 * Rows are real buttons wired to their panels, so the whole thing works from
 * the keyboard and announces its state.
 */

const TINTS: Record<string, { open: string; bar: string }> = {
  magenta: { open: "bg-magenta text-ink", bar: "bg-magenta" },
  orange: { open: "bg-orange text-ink", bar: "bg-orange" },
  teal: { open: "bg-teal text-ink", bar: "bg-teal" },
  lime: { open: "bg-lime text-ink", bar: "bg-lime" },
  periwinkle: { open: "bg-periwinkle text-ink", bar: "bg-periwinkle" },
};

export default function WhyAttend() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-paper py-24 text-on-paper sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 text-on-paper/[0.07] grid-field" />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal from="up">
              <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-on-paper-dim">
                <Sparkle aria-hidden className="w-3 text-orange" />
                Why attend
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Five reasons to spend the day here."
              className="mt-6 block max-w-[15ch] font-display font-medium text-giant"
            />
          </div>
          <Reveal from="up" delay={120} className="lg:col-span-5">
            <p className="max-w-md font-text text-lead text-on-paper-dim">
              Real technology exposure, mentors who have done the job, and a
              roadmap you can act on the following Monday.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t-2 border-ink/85">
          {pillars.map((pillar, i) => {
            const isOpen = open === i;
            const tint = TINTS[pillar.tint] ?? TINTS.magenta;
            return (
              <Reveal key={pillar.kicker} from="up" delay={i * 70}>
                <div
                  className={`group border-b-2 border-ink/85 transition-colors duration-500 ${
                    isOpen ? tint.open : "bg-transparent hover:bg-ink/[0.04]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`pillar-${i}`}
                      className="flex w-full items-center gap-5 px-4 py-6 text-left sm:gap-8 sm:px-6 sm:py-8"
                    >
                      <span
                        className={`font-display text-xl font-medium tabular-nums transition-opacity sm:text-2xl ${
                          isOpen ? "opacity-70" : "opacity-40"
                        }`}
                      >
                        {pillar.kicker}
                      </span>{" "}
                      <span className="flex-1 font-display text-[clamp(1.5rem,4.2vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.025em]">
                        {pillar.title}
                      </span>
                      <span
                        aria-hidden
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-current text-lg transition-transform duration-400 ${
                          isOpen ? "rotate-45" : "rotate-0 group-hover:rotate-90"
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  {/* Height animates via grid-template-rows, which needs no
                      measured pixel value and so survives text reflow. */}
                  <div
                    id={`pillar-${i}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl px-4 pb-8 pl-[3.5rem] font-text text-lead sm:px-6 sm:pl-[5.5rem]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
