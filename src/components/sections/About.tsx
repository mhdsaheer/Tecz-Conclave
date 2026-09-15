import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import SplitText from "@/components/motion/SplitText";
import { Sunburst, Sparkle } from "@/components/art/Motifs";
import { event } from "@/lib/site";

/**
 * What TecZ is, and what the name means.
 *
 * Lifted straight from the deck's own About page, including its device: the
 * oversized purple hand reaching in from the edge to point at the copy. That
 * gesture is the reason this reads as the event's page and not a generic
 * "about us" — so the hand is a structural element here, sized to break the
 * section's boundary, not a decoration parked in a corner.
 *
 * First light section after two saturated ones: the page needs the breath.
 */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-paper py-24 text-on-paper sm:py-32 lg:py-40"
    >
      <div aria-hidden className="absolute inset-0 text-on-paper/[0.07] grid-field" />

      {/* The hand, reaching in from the right exactly as it does on the deck. */}
      <Parallax
        speed={-0.06}
        className="pointer-events-none absolute -right-16 top-24 hidden w-[16rem] rotate-[270deg] opacity-95 md:block md:w-[19rem] lg:-right-15 lg:w-[23rem]"
      >
        <Image
          src="/images/purple-hand.png"
          alt=""
          width={5805}
          height={4387}
          sizes="(max-width: 768px) 22rem, (max-width: 1024px) 30rem, 38rem"
          className="h-auto w-full"
        />
      </Parallax>

      <Sunburst
        aria-hidden
        className="pointer-events-none absolute -left-28 bottom-8 w-72 text-orange/20 animate-spin-slower"
      />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <Reveal from="up">
          <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-on-paper-dim">
            <Sparkle aria-hidden className="w-3 text-magenta" />
            About the event
          </p>
        </Reveal>

        <SplitText
          as="h2"
          text="More than an open house."
          className="mt-6 block max-w-[14ch] font-display font-medium text-giant text-on-paper"
        />

        <div className="mt-14 grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12">
          <Reveal from="up" className="lg:col-span-7">
            <div className="max-w-2xl space-y-6 font-text text-lead text-on-paper-dim">
              <p>
                <strong className="font-bold text-on-paper">TecZ</strong> is a
                career discovery event that welcomes students and parents into
                the world of {event.host}. You come to explore industry-focused
                courses, talk to mentors, sit in the learning environment, and
                leave with a clear picture of the career paths waiting on the
                other side.
              </p>
              <p>
                The name carries two readings at once.{" "}
                <strong className="font-bold text-on-paper">TEC</strong> is
                Technology Education Conclave — a place where technology,
                education and opportunity meet.{" "}
                <strong className="font-bold text-on-paper">Z</strong> is Gen Z,
                the generation about to build the next decade of it.
              </p>
              <p>
                Together they are Techno Dot and Gen Z in one word: today&apos;s
                students, equipped with the skills, the mindset and the
                real-world experience tomorrow&apos;s industries actually ask
                for.
              </p>
            </div>
          </Reveal>

          {/* Fact stack. Flat blocks of brand colour rather than cards — the
              deck has no soft shadows anywhere in it. */}
          <Reveal from="up" delay={140} className="lg:col-span-5">
            <dl className="grid grid-cols-2 gap-3">
              {[
                { k: "Date", v: event.dateLabel, tint: "bg-purple text-white" },
                { k: "Day", v: event.dayLabel, tint: "bg-orange text-ink" },
                { k: "Time", v: event.timeLabel, tint: "bg-teal text-ink" },
                { k: "Venue", v: event.venue, tint: "bg-ink text-white" },
                { k: "Entry", v: "Free", tint: "bg-lime text-ink" },
                { k: "Open to", v: "Students & parents", tint: "bg-yellow text-ink" },
              ].map((item) => (
                <div key={item.k} className={`${item.tint} p-5 sm:p-6`}>
                  <dt className="font-text text-[0.66rem] font-bold uppercase tracking-[0.2em] opacity-70">
                    {item.k}
                  </dt>
                  <dd className="mt-2 font-display text-xl font-medium leading-tight sm:text-2xl">
                    {item.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
