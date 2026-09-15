"use client";

import { useEffect, useRef, type ElementType } from "react";

/**
 * Headline that rises word by word out of its own baseline.
 *
 * Each word gets a clipping wrapper so the letters slide up from behind the
 * line rather than fading in place — the difference between type that arrives
 * and type that merely appears.
 *
 * The text stays a single readable string in the DOM's accessibility tree:
 * the visual split is marked aria-hidden and the whole phrase is restated on
 * the wrapper, so a screen reader announces "Learn what AI can't replace" and
 * not eleven separate fragments.
 */
export default function SplitText({
  text,
  as: Tag = "span",
  className = "",
  wordClassName = "",
  stagger = 55,
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  /** Milliseconds between consecutive words. */
  stagger?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} data-shown="false" aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, i) => (
          // The separating space sits outside the clipping box. Inside it,
          // the overflow:hidden inline-block swallows the space and the
          // words run together. A plain space, not a non-breaking one, so
          // long headlines still wrap.
          <span key={`${word}-${i}`}>
            <span
              data-reveal-word=""
              className={wordClassName}
              style={{ "--word-delay": `${delay + i * stagger}ms` } as React.CSSProperties}
            >
              <span>{word}</span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}
