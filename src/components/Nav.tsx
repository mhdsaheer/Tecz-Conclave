"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, event } from "@/lib/site";
import { Sunburst, Sparkle } from "@/components/art/Motifs";

/**
 * Site header.
 *
 * Over the hero it is bare white type on the purple ground; once the hero is
 * behind you it collapses into a floating ink pill so it stays legible against
 * whatever section is passing underneath. Mobile gets a full-bleed panel rather
 * than a dropdown — at that size the menu may as well be a destination.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* Condense once the hero is mostly past. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll spy: mark the section currently occupying the middle of the screen. */
  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector(n.href))
      .filter((el): el is Element => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const onScreen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (onScreen) setActive(`#${onScreen.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* While the panel is open: lock the page, close on Escape, keep Tab inside. */
  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    return () => {
      body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const go = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    // Move keyboard focus with the viewport, or the next Tab starts from the top.
    (target as HTMLElement).setAttribute("tabindex", "-1");
    (target as HTMLElement).focus({ preventScroll: true });
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 transition-all duration-500 ${
          scrolled
            ? "mt-3 w-[min(72rem,calc(100%-1.5rem))] rounded-full border border-white/12 bg-ink/85 px-4 py-2.5 shadow-[0_16px_50px_-18px_rgba(0,0,0,.85)] backdrop-blur-xl sm:px-6"
            : "mt-0 w-full border border-transparent px-5 py-6 sm:px-8 lg:px-12"
        }`}
      >
        <Link
          href="/"
          aria-label={`${event.name} home`}
          className="group relative shrink-0"
        >
          <Image
            src="/images/brand/wordmark-white.png"
            alt=""
            width={1000}
            height={321}
            priority={false}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 640px) 90px, 116px"
            className={`h-auto w-[90px] transition-all duration-500 group-hover:opacity-80 sm:w-[116px] ${
              scrolled ? "sm:w-[100px]" : ""
            }`}
          />
        </Link>

        {/* Desktop links */}
        <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 font-text text-[0.8rem] font-bold uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-4 -bottom-0.5 h-[2px] origin-left bg-magenta transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/register"
            className="group relative hidden overflow-hidden rounded-full bg-magenta px-6 py-3 font-text text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            <span className="relative z-10">Register free</span>
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-white transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover:translate-x-0"
            />
            <span className="relative z-10 sr-only">for {event.name}</span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur-md transition-colors hover:bg-white/15 lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-[2px] w-full bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-[2px] w-full bg-current transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[2px] w-full bg-current transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="pointer-events-auto fixed inset-0 z-40 overflow-hidden bg-purple lg:hidden"
      >
        <div aria-hidden className="absolute inset-0 text-white/10 grid-field" />
        <Sunburst
          className="pointer-events-none absolute -right-16 -top-16 w-64 text-magenta/50 animate-spin-slow"
        />
        <Sparkle className="pointer-events-none absolute bottom-24 left-6 w-14 text-yellow" />

        <div className="relative flex h-full flex-col justify-between px-7 pb-10 pt-28">
          <nav aria-label="Sections" className="flex flex-col">
            {nav.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                style={{ transitionDelay: `${120 + i * 55}ms` }}
                className={`border-b border-white/15 py-4 font-display text-[2.6rem] font-medium leading-none tracking-[-0.03em] text-white transition-all duration-500 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-5">
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-magenta px-8 py-5 text-center font-text text-sm font-extrabold uppercase tracking-[0.18em] text-ink"
            >
              Register free
            </Link>
            <p className="font-text text-sm text-white/70">
              {event.dateLabel} · {event.venue}
              <br />
              <a href={event.phoneHref} className="underline underline-offset-4 hover:text-white">
                {event.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
