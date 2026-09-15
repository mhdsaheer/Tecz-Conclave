"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Scroll-triggered entrance.
 *
 * The hidden state lives in CSS behind an `html.js` class that a blocking
 * script in the document head sets before first paint. That ordering matters:
 * the previous implementation inline-styled `opacity: 0` during render, so if
 * the observer never ran — JS disabled, a bundle that failed to load, an older
 * browser — the entire page stayed invisible with no way back. Gating on `.js`
 * means no-JS visitors get the full page immediately, and everyone else gets
 * the animation without a flash of visible content first.
 *
 * Reduced-motion visitors are opted out in the same stylesheet, so nothing here
 * needs to branch on it.
 */

type RevealProps = {
  children: ReactNode;
  /** Direction the element travels in from. */
  from?: "up" | "down" | "left" | "right" | "scale" | "none";
  /** Milliseconds. */
  delay?: number;
  duration?: number;
  /** Fraction of the element that must be on screen before it fires. */
  amount?: number;
  className?: string;
  as?: ElementType;
};

export default function Reveal({
  children,
  from = "up",
  delay = 0,
  duration = 900,
  amount = 0.15,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Anything already on screen at mount should not wait for a scroll event.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: amount, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [amount]);

  return (
    <Tag
      ref={ref}
      data-reveal={from}
      data-shown="false"
      className={className}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          "--reveal-duration": `${duration}ms`,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
