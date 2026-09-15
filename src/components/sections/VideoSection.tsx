"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { Sparkle } from "@/components/art/Motifs";

/**
 * The event film.
 *
 * The closed state used to be a flat purple panel. The original poster path
 * pointed at a file that is not in the repo, so instead of a broken image it
 * fell back to an empty colour block with a play button floating in the middle
 * of it — it read as a placeholder because that is what it was.
 *
 * The poster is now a frame lifted out of the film itself, 6.5s in, where the
 * wide auditorium shot carries the least baked-in text for the overlay to fight
 * with. At 42 KB it is under 1% of the 4.56 MB MP4, and the MP4 is still only
 * fetched when play is pressed — scrolling past costs the poster and nothing
 * else.
 *
 * `RUNTIME` is the film's real length, read off the container: 10.005s. It is
 * stated up front because a play button with no duration on it implies a
 * feature, and this is ten seconds.
 */

const RUNTIME = "0:10";
const POSTER = "/images/film-poster.webp";

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="film"
      aria-labelledby="film-heading"
      className="relative overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 text-white/[0.08] grid-field" />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <Reveal from="up">
          <div className="flex items-center gap-4">
            <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-white/55">
              <Sparkle aria-hidden className="w-3 text-orange" />
              The film
            </p>
            <span aria-hidden className="h-px flex-1 bg-white/15" />
            <span className="font-text text-xs font-bold uppercase tracking-[0.2em] text-white/55 tabular-nums">
              {RUNTIME}
            </span>
          </div>
        </Reveal>

        {/* Heading left, the line that used to leave the row half empty on the
            right, bottom-aligned so both sit on the same baseline. */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <SplitText
            as="h2"
            text="See what the day looks like."
            className="block max-w-[14ch] font-display font-medium text-giant lg:col-span-7"
          />
          <Reveal from="up" delay={120} className="lg:col-span-5">
            <p className="max-w-md font-text text-lead text-white/70">
              Ten seconds inside the room — the stage, the screens and the people
              you would be spending the day with.
            </p>
          </Reveal>
        </div>

        <Reveal from="up" delay={160}>
          <div className="relative mt-12 aspect-video w-full overflow-hidden bg-ink-soft">
            {playing ? (
              <video
                src="/images/tec.mp4"
                poster={POSTER}
                controls
                autoPlay
                playsInline
                // Ten seconds is short enough that freezing on the last frame
                // reads as a stall; returning to the poster makes replaying it
                // one click rather than a scrub back to zero.
                onEnded={() => setPlaying(false)}
                className="h-full w-full bg-black object-cover"
              >
                Your browser cannot play this video.
              </video>
            ) : (
              <>
                <Image
                  src={POSTER}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(max-width: 1360px) 100vw, 1360px"
                  className="object-cover"
                />

                {/* Scrim weighted to the bottom, so the control has
                    something to sit on without flattening the shot above it.
                    Then the grid over the top, which is what ties the panel
                    back to every other section on the page. */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent"
                />
                <div aria-hidden className="absolute inset-0 " />

                {/*
                  The control sits bottom-left rather than dead centre. Every
                  frame in this reel is either a split-screen transition or has
                  the campaign's own wording burned into the middle of it — a
                  centred play button landed straight on top of that. Off to the
                  corner it never collides, and the whole panel stays the hit
                  area regardless.
                */}
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0 flex items-end"
                >
                  <span className="flex items-center gap-4 p-5 sm:gap-5 sm:p-8">
                    <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-ink transition-all duration-400 group-hover:scale-110 group-hover:bg-magenta group-hover:text-white sm:h-16 sm:w-16">
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-white/40 animate-pulse-ring"
                      />
                      <span aria-hidden className="relative ml-0.5 text-lg sm:text-xl">
                        ▶
                      </span>
                    </span>
                    <span className="text-left font-text text-[0.72rem] font-extrabold uppercase tracking-[0.22em] text-white">
                      Play the film
                      <span aria-hidden className="block pt-1 text-white/55">
                        {RUNTIME}
                      </span>
                    </span>
                  </span>
                </button>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
