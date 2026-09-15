"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { Sparkle, Sunburst } from "@/components/art/Motifs";
import { faqs, event } from "@/lib/site";

/**
 * Questions people actually ask.
 *
 * Rows are buttons wired to their panels through aria-controls/aria-expanded,
 * and open one at a time. Panel height animates through grid-template-rows so
 * no pixel height has to be measured, which means the answer can reflow at any
 * width without the transition breaking.
 */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-paper py-24 text-on-paper sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 text-on-paper/[0.07] grid-field" />
      <Sunburst
        aria-hidden
        className="pointer-events-none absolute -right-28 top-24 w-[20rem] text-yellow/40 animate-spin-slower"
      />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal from="up">
              <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-on-paper-dim">
                <Sparkle aria-hidden className="w-3 text-magenta" />
                Questions
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Before you come."
              className="mt-6 block font-display font-medium text-giant"
            />
            <Reveal from="up" delay={140}>
              <p className="mt-6 max-w-sm font-text text-lead text-on-paper-dim">
                Still unsure about something? Call us on{" "}
                <a
                  href={event.phoneHref}
                  className="font-bold text-on-paper underline decoration-magenta decoration-2 underline-offset-4 transition-colors hover:text-magenta"
                >
                  {event.phone}
                </a>
                .
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <dl className="border-t-2 border-ink/85">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={faq.q} from="up" delay={i * 60}>
                    <div className="border-b-2 border-ink/85">
                      <dt>
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : i)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-${i}`}
                          className="group flex w-full items-start gap-5 py-6 text-left sm:gap-8 sm:py-7"
                        >
                          <span className="mt-1 font-text text-xs font-bold tabular-nums text-on-paper-dim">
                            0{i + 1}
                          </span>{" "}
                          <span className="flex-1 font-display text-xl font-medium leading-snug transition-colors group-hover:text-magenta sm:text-2xl">
                            {faq.q}
                          </span>
                          <span
                            aria-hidden
                            className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink text-lg transition-all duration-400 ${
                              isOpen
                                ? "rotate-45 border-magenta bg-magenta text-white"
                                : "group-hover:rotate-90"
                            }`}
                          >
                            +
                          </span>
                        </button>
                      </dt>
                      <dd
                        id={`faq-${i}`}
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-2xl pb-7 pl-[2.25rem] font-text text-lead text-on-paper-dim sm:pl-[3.5rem]">
                            {faq.a}
                          </p>
                        </div>
                      </dd>
                    </div>
                  </Reveal>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
