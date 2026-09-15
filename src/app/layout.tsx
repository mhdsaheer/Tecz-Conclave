import type { Metadata, Viewport } from "next";
import { accent, display, text } from "./fonts";
import { event } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${event.name} — ${event.full}`,
    template: `%s | ${event.name}`,
  },
  description:
    "TecZ is a career discovery conclave by Technodot Academy: real technology, real mentors, and an honest look at where a tech career actually leads. Free to attend.",
  applicationName: event.name,
  keywords: [
    "TecZ",
    "Technology Education Conclave",
    "Technodot Academy",
    "tech careers Kerala",
    "student career event",
  ],
  openGraph: {
    type: "website",
    siteName: event.name,
    title: `${event.name} — ${event.full}`,
    description: `${event.dateLabel} · ${event.venue}. Learn what AI can't replace.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${event.name} — ${event.full}`,
    description: `${event.dateLabel} · ${event.venue}. Learn what AI can't replace.`,
  },
  icons: { icon: "/images/favicon.png" },
};

export const viewport: Viewport = {
  // Matches the hero's ground, so the browser chrome on mobile continues the
  // page rather than framing it.
  themeColor: "#7e139f",
  colorScheme: "light",
};

/**
 * Structured data for the event itself. Search engines surface the date and
 * venue directly from this, which matters far more for a one-day event than
 * for an ordinary page.
 */
const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  name: `${event.name} — ${event.full}`,
  startDate: event.startsAt,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: event.venue,
    address: { "@type": "PostalAddress", addressLocality: event.city },
  },
  organizer: { "@type": "Organization", name: event.host, url: `https://${event.site}` },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${accent.variable}`}>
      <body className="min-h-screen bg-paper font-text text-on-paper antialiased">
        {/*
          Reveal styles hide their targets by default so nothing flashes into
          view before the observer catches it. This turns that off wholesale
          when scripting is unavailable, which is the one case where the
          observer will never run and the content would otherwise stay hidden.

          It has to be a stylesheet rather than a flag toggled from JS: React
          hydrates <html> strictly, and both adding a class and adding an
          attribute to it before hydration are reported as mismatches it
          refuses to patch up.
        */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                "[data-reveal],[data-reveal-word]>span{opacity:1!important;transform:none!important}",
            }}
          />
        </noscript>

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded-full focus:bg-ink focus:px-6 focus:py-3 focus:font-text focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>

        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
      </body>
    </html>
  );
}
