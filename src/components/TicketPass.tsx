"use client";

import { useState } from "react";
import { event } from "@/lib/site";
import { Sunburst, Sparkle } from "@/components/art/Motifs";

/**
 * The pass a visitor gets after registering.
 *
 * Three things changed beyond the art direction:
 *
 * 1. The QR image is built from a third-party endpoint, and the previous
 *    version put the attendee's full name in that URL — sending a real
 *    person's name to an unrelated host on every render, and writing it into
 *    that host's access logs. Only the booking reference goes over now, which
 *    is all a door scanner needs to look the pass up.
 * 2. The pass claimed "CONFIRMED SEAT — ROW A, NO. 42" for everyone. There is
 *    no seat allocation behind it, so it is gone.
 * 3. The PNG export drew in Inter, which the site no longer loads; it now uses
 *    the same families as the page, with the export falling back cleanly if a
 *    face is unavailable to canvas.
 */

type Props = {
  ticketId: string;
  fullName: string;
  email: string;
  domain: string;
  qualification: string;
};

const QR_SIZE = 260;

export default function TicketPass({ ticketId, fullName, domain }: Props) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  /* Booking reference only — no name, no email. */
  const qrUrl =
    `https://api.qrserver.com/v1/create-qr-code/?size=${QR_SIZE}x${QR_SIZE}` +
    `&data=${encodeURIComponent(`TECZ-${ticketId}`)}&color=0a0510&bgcolor=ffffff`;

  const download = async () => {
    if (busy) return;
    setBusy(true);
    setExportError(null);

    try {
      const scale = 2;
      const w = 400 * scale;
      const h = 640 * scale;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      const display = 'Outfit, "Segoe UI", system-ui, sans-serif';
      const text = '"Cabinet Grotesk", "Segoe UI", system-ui, sans-serif';

      // Purple field with the ink stub, matching the rendered pass.
      ctx.fillStyle = "#7e139f";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#0a0510";
      ctx.fillRect(0, 470 * scale, w, h - 470 * scale);

      ctx.textAlign = "center";

      ctx.fillStyle = "#ffffff";
      ctx.font = `500 ${34 * scale}px ${display}`;
      ctx.fillText("tecZ", w / 2, 62 * scale);

      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.font = `700 ${9 * scale}px ${text}`;
      ctx.fillText("TECHNOLOGY EDUCATION CONCLAVE", w / 2, 84 * scale);

      ctx.fillStyle = "#ffffff";
      ctx.font = `500 ${26 * scale}px ${display}`;
      ctx.fillText(fullName || "Attendee", w / 2, 132 * scale);

      ctx.fillStyle = "#fed73b";
      ctx.font = `700 ${11 * scale}px ${text}`;
      ctx.fillText((domain || "").toUpperCase(), w / 2, 154 * scale);

      // QR panel
      const box = 190 * scale;
      const bx = (w - box) / 2;
      const by = 186 * scale;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(bx, by, box, box);

      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = qrUrl;
      const loaded = await new Promise<boolean>((resolve) => {
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
      });
      if (loaded) {
        ctx.drawImage(img, bx + 14 * scale, by + 14 * scale, box - 28 * scale, box - 28 * scale);
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${11 * scale}px ${text}`;
      ctx.fillText(event.dateLabel.toUpperCase(), w / 2, 420 * scale);
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.fillText(`${event.timeLabel.toUpperCase()} · ${event.venue.toUpperCase()}`, w / 2, 442 * scale);

      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.font = `700 ${10 * scale}px ${text}`;
      ctx.fillText("BOOKING REFERENCE", w / 2, 528 * scale);
      ctx.fillStyle = "#ffffff";
      ctx.font = `500 ${24 * scale}px ${display}`;
      ctx.fillText(ticketId, w / 2, 562 * scale);

      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.font = `500 ${10 * scale}px ${text}`;
      ctx.fillText(`${event.host} · ${event.city}`, w / 2, 600 * scale);

      // Reading pixels back from a canvas that drew a cross-origin image throws
      // if the host did not allow it, so this is the step that can fail.
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `TecZ-pass-${ticketId}.png`;
      link.href = url;
      link.click();
    } catch {
      setExportError("Could not build the image. Screenshot the pass instead.");
    } finally {
      setBusy(false);
    }
  };

  const share = async () => {
    const payload = {
      title: `${event.name} pass`,
      text: `I'm going to ${event.name} on ${event.dateLabel}. Booking ${ticketId}.`,
      url: typeof window !== "undefined" ? window.location.origin : undefined,
    };

    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch {
        /* Dismissed by the visitor — nothing to report. */
      }
    }

    try {
      await navigator.clipboard.writeText(`${payload.text} ${payload.url ?? ""}`.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setExportError("Clipboard unavailable in this browser.");
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="relative overflow-hidden bg-purple text-white">
        <div aria-hidden className="absolute inset-0 text-white/15 grid-field" />
        <Sunburst
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-12 w-40 text-magenta/60 animate-spin-slow"
        />

        <div className="relative px-7 pb-7 pt-8 text-center">
          <p className="font-display text-3xl font-medium leading-none">tecZ</p>
          <p className="mt-2 font-text text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/70">
            {event.full}
          </p>

          <p className="mt-7 break-words font-display text-2xl font-medium leading-tight">
            {fullName || "Attendee"}
          </p>
          {domain ? (
            <p className="mt-1 font-text text-[0.68rem] font-bold uppercase tracking-[0.14em] text-yellow">
              {domain}
            </p>
          ) : null}

          <div className="mx-auto mt-6 w-fit bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrUrl}
              alt={`QR code for booking ${ticketId}`}
              width={QR_SIZE}
              height={QR_SIZE}
              className="h-40 w-40"
            />
          </div>

          <p className="mt-6 font-text text-[0.68rem] font-bold uppercase tracking-[0.14em]">
            {event.dateLabel}
          </p>
          <p className="font-text text-[0.68rem] uppercase tracking-[0.14em] text-white/70">
            {event.timeLabel} · {event.venue}
          </p>
        </div>

        {/* Stub */}
        <div className="relative bg-ink px-7 py-6 text-center">
          <span
            aria-hidden
            className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-paper-pure"
          />
          <span
            aria-hidden
            className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-paper-pure"
          />
          <p className="font-text text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/45">
            Booking reference
          </p>
          <p className="mt-1.5 font-display text-2xl font-medium tracking-[0.02em]">
            {ticketId}
          </p>
          <Sparkle aria-hidden className="mx-auto mt-3 w-3 text-magenta" />
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={download}
          disabled={busy}
          className="flex-1 bg-ink px-5 py-4 font-text text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-magenta disabled:opacity-60"
        >
          {busy ? "Building…" : "Download pass"}
        </button>
        <button
          type="button"
          onClick={share}
          className="border-2 border-ink px-5 py-4 font-text text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-white"
        >
          {copied ? "Copied" : "Share"}
        </button>
      </div>

      <p aria-live="polite" className="mt-3 min-h-[1.25rem] font-text text-xs text-on-paper-dim">
        {exportError}
      </p>
    </div>
  );
}
