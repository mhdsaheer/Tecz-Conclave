import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { Sparkle, Sunburst } from "@/components/art/Motifs";
import { contacts, event } from "@/lib/site";

/**
 * Partners — not yet announced.
 *
 * This section previously displayed hand-redrawn Sony, Amazon, Google and
 * Microsoft logos under tiers like "Platinum" and "Global Innovation Partner".
 * None of those companies sponsor the event, so the page was claiming
 * endorsements it does not have. That is a straightforward misrepresentation,
 * and no amount of art direction fixes it.
 *
 * In its place: an honest reveal state that still holds the slot in the layout,
 * plus the route for organisations who do want to sponsor. When real partners
 * are confirmed, drop them into `partners` below and render logo files supplied
 * by the partners themselves — never redrawn approximations.
 */

/** Confirmed partners. Populate with { name, logo, tier } once signed. */
const partners: { name: string; logo: string; tier: string }[] = [];

const partnership = contacts.find((c) => c.label === "Partnerships") ?? contacts[0];

export default function Partners() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="relative overflow-hidden bg-paper py-24 text-on-paper sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 text-on-paper/[0.07] grid-field" />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal from="up">
              <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-on-paper-dim">
                <Sparkle aria-hidden className="w-3 text-lime" />
                Partners
              </p>
            </Reveal>

            <SplitText
              as="h2"
              text="Being announced."
              className="mt-6 block font-display font-medium text-giant"
            />

            <Reveal from="up" delay={140}>
              <p className="mt-6 max-w-md font-text text-lead text-on-paper-dim">
                Hiring partners and industry sponsors for the{" "}
                {event.startsAt.slice(0, 4)} conclave are being confirmed now.
                They will be listed here as they sign.
              </p>
              <a
                href={`mailto:${partnership.email}`}
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-text text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-magenta"
              >
                Partner with TecZ
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {partners.length > 0 ? (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {partners.map((partner) => (
                  <li
                    key={partner.name}
                    className="flex aspect-[4/3] items-center justify-center bg-white p-6"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-12 w-auto object-contain"
                    />
                  </li>
                ))}
              </ul>
            ) : (
              /* Placeholder tiles. Solid blocks carrying the brand marks —
                 the earlier dashed outlines read as a grid that had failed to
                 load rather than a slot waiting to be filled. Marked decorative
                 so a screen reader gets the heading and the sentence above, not
                 six empty cells. */
              <ul aria-hidden className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  "text-magenta",
                  "text-purple",
                  "text-teal",
                  "text-orange",
                  "text-lime",
                  "text-violet",
                ].map((tint, i) => (
                  <Reveal key={tint} from="scale" delay={i * 70} as="li">
                    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-white">
                      <Sunburst
                        className={`${tint} w-20 opacity-20 animate-spin-slower`}
                        style={{ animationDelay: `${i * 1.6}s` }}
                      />
                      <span className="absolute bottom-3 left-4 font-text text-[0.6rem] font-bold uppercase tracking-[0.18em] text-on-paper-dim/60">
                        Slot {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
