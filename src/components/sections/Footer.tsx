import Image from "next/image";
import Link from "next/link";
import { Sparkle } from "@/components/art/Motifs";
import { event, nav, contacts, socials } from "@/lib/site";

/**
 * Footer.
 *
 * Closes on the full brand lockup at a size that lets it be read, with the
 * hashtag set oversized across the bottom edge as a final graphic beat.
 * Contact routes and section links come from lib/site, so nothing here drifts
 * out of step with the rest of the page.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-20 text-white sm:pt-24">
      <div aria-hidden className="absolute inset-0 text-white/[0.07] grid-field" />

      <div className="relative mx-auto max-w-[85rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-5">
            <Image
              src="/images/brand/lockup-white.png"
              alt={`${event.name} — ${event.full}, by ${event.host}`}
              width={1400}
              height={834}
              sizes="(max-width: 1024px) 60vw, 20rem"
              className="h-auto w-[14rem] sm:w-[17rem]"
            />
            <p className="mt-7 max-w-xs font-text text-sm leading-relaxed text-white/60">
              A career discovery conclave for students and parents, hosted by{" "}
              {event.host}.
            </p>
            <a
              href={`https://${event.site}`}
              className="mt-5 inline-flex items-center gap-2 font-text text-sm font-bold text-white transition-colors hover:text-magenta"
            >
              <Sparkle aria-hidden className="w-3 text-magenta" />
              {event.site}
            </a>
          </div>

          {/* Sections */}
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="font-text text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/65">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-text text-[0.95rem] text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/register"
                  className="font-text text-[0.95rem] font-bold text-magenta transition-colors hover:text-white"
                >
                  Register
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h2 className="font-text text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white/65">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-4">
              {contacts.map((contact) => (
                <li key={contact.email}>
                  <span className="block font-text text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white/65">
                    {contact.label}
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-text text-[0.95rem] text-white/80 transition-colors hover:text-white"
                  >
                    {contact.email}
                  </a>
                </li>
              ))}
              <li>
                <span className="block font-text text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white/65">
                  Phone
                </span>
                <a
                  href={event.phoneHref}
                  className="font-text text-[0.95rem] text-white/80 transition-colors hover:text-white"
                >
                  {event.phone}
                </a>
              </li>
            </ul>

            <ul className="mt-7 flex flex-wrap gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex rounded-full border border-white/25 px-4 py-2 font-text text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white hover:text-white"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/12 py-7 font-text text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {event.startsAt.slice(0, 4)} {event.host}. All rights reserved.
          </p>
          <p>
            {event.dateLabel} · {event.venue}, {event.city}
          </p>
        </div>
      </div>

      {/* Oversized hashtag, cropped by the page edge. */}
      <p
        aria-hidden
        className="select-none whitespace-nowrap text-center font-display text-[clamp(4rem,17vw,15rem)] font-medium leading-[0.78] tracking-[-0.05em] text-white/[0.07]"
      >
        {event.hashtag}
      </p>
    </footer>
  );
}
