"use client";

import type { ReactNode } from "react";

/**
 * Infinite horizontal ticker — the campaign's printed banner strip, moving.
 *
 * The track holds the children twice and slides exactly -50%, so the second
 * copy is under the cursor at the moment the first wraps and the seam never
 * shows. Animation is pure CSS, which keeps it off the main thread; the
 * reduced-motion rule in globals.css stops it and the track stays swipeable.
 *
 * Only the first copy is announced — the duplicate is aria-hidden so a screen
 * reader does not read the strip twice.
 */
export default function Marquee({
  children,
  speed = 42,
  reverse = false,
  className = "",
  pauseOnHover = true,
}: {
  children: ReactNode;
  /** Seconds for one full pass. Larger is slower. */
  speed?: number;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      // Horizontally scrollable on purpose: when the animation is stopped
      // for reduced motion, the strip can still be swiped to read in full.
      //
      // overflow-y has to be spelled out, because overflow is not two
      // independent axes. Setting one to anything but visible forces the other
      // from visible to auto, so overflow-x:auto alone quietly made this a
      // vertical scroll container too — and no-scrollbar hid the scrollbar that
      // would have explained it. The clamp() font sizes leave a fraction of a
      // pixel of slack, which is all a wheel over the strip needed to shift the
      // text up and down while the page stayed put.
      //
      // hidden, not clip: with the other axis on auto the spec computes clip to
      // hidden here anyway, so clip would only read as a stronger promise than
      // it keeps.
      className={`group relative flex overflow-x-auto overflow-y-hidden no-scrollbar ${className}`}
    >
      <div
        className={`flex min-w-max shrink-0 items-center will-change-transform ${
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        }`}
        style={{
          animation: `marquee-x ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
