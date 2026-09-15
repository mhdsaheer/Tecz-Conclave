"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-linked drift for the artwork layers.
 *
 * One shared observer and one shared scroll listener drive every instance on
 * the page: elements register themselves in a module-level set, a single rAF
 * pass writes all their transforms, and elements off screen are skipped
 * entirely. A listener per layer would have meant a dozen handlers competing
 * for the same frame.
 *
 * `speed` is the fraction of scroll distance the layer lags behind by.
 * Positive drifts up as you scroll down; negative drifts down.
 */

type Layer = { el: HTMLElement; speed: number; axis: "y" | "x"; visible: boolean };

const layers = new Set<Layer>();
let frame = 0;
let observer: IntersectionObserver | null = null;
let listening = false;

function paint() {
  frame = 0;
  const mid = window.innerHeight / 2;
  for (const layer of layers) {
    if (!layer.visible) continue;
    const rect = layer.el.getBoundingClientRect();
    // Distance of the element's centre from the viewport's centre, so a layer
    // sits at its authored position when centred and drifts either side of it.
    const offset = (rect.top + rect.height / 2 - mid) * layer.speed;
    layer.el.style.transform =
      layer.axis === "y"
        ? `translate3d(0, ${offset.toFixed(2)}px, 0)`
        : `translate3d(${offset.toFixed(2)}px, 0, 0)`;
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(paint);
}

function register(layer: Layer) {
  layers.add(layer);

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          for (const l of layers) {
            if (l.el === entry.target) l.visible = entry.isIntersecting;
          }
        }
        schedule();
      },
      { rootMargin: "20% 0px" }
    );
  }
  observer.observe(layer.el);

  if (!listening) {
    listening = true;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  schedule();

  return () => {
    observer?.unobserve(layer.el);
    layers.delete(layer);
    layer.el.style.transform = "";
    if (layers.size === 0 && listening) {
      listening = false;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  };
}

export default function Parallax({
  children,
  speed = 0.12,
  axis = "y",
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  axis?: "y" | "x";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Drifting layers are decoration; a visitor who asked for less motion gets
    // them pinned where they were authored.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return register({ el, speed, axis, visible: false });
  }, [speed, axis]);

  return (
    <div ref={ref} className={className} aria-hidden>
      {children}
    </div>
  );
}
