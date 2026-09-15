"use client";

import { useState } from "react";
import Link from "next/link";
import TicketPass from "@/components/TicketPass";
import { Sunburst, Sparkle, Burst } from "@/components/art/Motifs";
import { event, domains, gains } from "@/lib/site";

/**
 * Registration.
 *
 * ⚠️ This form does not submit anywhere. It never has: the handler waits 1.2s,
 * invents a booking reference on the client and shows the pass. Nothing is
 * stored, no confirmation is sent, and a visitor who closes the tab has no
 * record of having registered. Wiring `submit()` below to a real endpoint —
 * a server action, a form service, the academy's CRM — is the one piece of
 * work this page still needs.
 *
 * What did change: fields are properly labelled and associated with their
 * errors, validation reports per field instead of relying on browser bubbles,
 * and the confirmation moves focus so the outcome is announced rather than
 * silently swapped in.
 */

const QUALIFICATIONS = [
  "Plus Two / Higher Secondary",
  "Undergraduate (BCA / BSc / BTech / BCom)",
  "Postgraduate (MCA / MSc / MTech)",
  "Fresh graduate",
  "Working professional",
] as const;

type Fields = {
  fullName: string;
  email: string;
  phone: string;
  qualification: string;
  institution: string;
  domain: string;
};

const EMPTY: Fields = {
  fullName: "",
  email: "",
  phone: "",
  qualification: QUALIFICATIONS[1],
  institution: "",
  domain: domains[0],
};

function validate(values: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!values.fullName.trim()) errors.fullName = "Tell us who is coming.";
  if (!values.email.trim()) errors.email = "We need an email to send your pass.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "That email address doesn't look complete.";
  const digits = values.phone.replace(/\D/g, "");
  if (!digits) errors.phone = "A phone number, in case we need to reach you.";
  else if (digits.length < 10) errors.phone = "That looks too short to be a phone number.";
  return errors;
}

export default function RegisterPage() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [busy, setBusy] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const set = (key: keyof Fields, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    // Clear a field's error the moment it is being corrected, rather than
    // making the visitor resubmit to find out whether they fixed it.
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(firstKey)?.focus();
      return;
    }

    setBusy(true);
    // TODO: replace with a real submission. Until then nothing is persisted.
    await new Promise((r) => setTimeout(r, 900));
    setTicketId(`TCZ-${Math.floor(100000 + Math.random() * 900000)}`);
    setBusy(false);
  };

  return (
    <div className="min-h-screen bg-paper text-on-paper">
      {/* Header */}
      <header className="border-b-2 border-ink/85">
        <div className="mx-auto flex max-w-[85rem] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-text text-[0.72rem] font-extrabold uppercase tracking-[0.16em] transition-colors hover:text-magenta"
          >
            <span aria-hidden className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Back to {event.name}
          </Link>
          <p className="hidden font-text text-[0.7rem] font-bold uppercase tracking-[0.18em] text-on-paper-dim sm:block">
            {event.dateLabel} · {event.venue}
          </p>
        </div>
      </header>

      <main id="main" className="mx-auto grid max-w-[85rem] grid-cols-1 gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-20">
        {/* Left: what you're signing up for */}
        <section aria-labelledby="register-heading" className="lg:col-span-5">
          <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.24em] text-on-paper-dim">
            <Sparkle aria-hidden className="w-3 text-magenta" />
            Registration
          </p>

          <h1
            id="register-heading"
            className="mt-6 max-w-[10ch] font-display font-medium text-giant"
          >
            Claim your pass.
          </h1>

          <p className="mt-6 max-w-md font-text text-lead text-on-paper-dim">
            Free entry. One form, and your pass appears on the next screen —
            keep it on your phone for the door.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-3">
            <div className="bg-purple p-5 text-white">
              <dt className="font-text text-[0.64rem] font-bold uppercase tracking-[0.2em] opacity-70">
                Date
              </dt>
              <dd className="mt-2 font-display text-xl font-medium">{event.dateLabel}</dd>
            </div>
            <div className="bg-ink p-5 text-white">
              <dt className="font-text text-[0.64rem] font-bold uppercase tracking-[0.2em] opacity-70">
                Venue
              </dt>
              <dd className="mt-2 font-display text-xl font-medium">{event.venue}</dd>
            </div>
          </dl>

          <ul className="mt-8 space-y-3">
            {gains.map((gain) => (
              <li key={gain} className="flex items-start gap-3 font-text text-[0.95rem]">
                <Sparkle aria-hidden className="mt-1.5 w-3 shrink-0 text-magenta" />
                {gain}
              </li>
            ))}
          </ul>
        </section>

        {/* Right: the form, or the pass */}
        <section
          aria-labelledby="form-heading"
          className="relative lg:col-span-7"
        >
          <Sunburst
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-16 -z-10 w-64 text-lime/40 animate-spin-slower"
          />

          {ticketId ? (
            <div className="border-2 border-ink bg-paper-pure p-7 sm:p-10">
              <div
                tabIndex={-1}
                ref={(el) => el?.focus()}
                className="outline-none"
              >
                <p className="flex items-center gap-3 font-text text-xs font-bold uppercase tracking-[0.22em] text-magenta">
                  <Burst aria-hidden className="w-4" />
                  You&apos;re in
                </p>
                <h2 id="form-heading" className="mt-4 font-display font-medium text-huge">
                  See you on the 1st.
                </h2>
                <p className="mt-4 max-w-md font-text text-lead text-on-paper-dim">
                  Save this pass — a screenshot is enough. Bring it to the door
                  at {event.venue}.
                </p>
              </div>

              <div className="mt-10 flex flex-col items-start gap-8 sm:flex-row">
                <TicketPass
                  ticketId={ticketId}
                  fullName={values.fullName}
                  email={values.email}
                  domain={values.domain}
                  qualification={values.qualification}
                />

                <div className="w-full sm:w-auto">
                  <Link
                    href="/"
                    className="inline-flex w-full items-center justify-center border-2 border-ink px-7 py-4 font-text text-[0.72rem] font-extrabold uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-white sm:w-auto"
                  >
                    Back to the event
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              className="border-2 border-ink bg-paper-pure p-7 sm:p-10"
            >
              <h2 id="form-heading" className="font-display text-2xl font-medium sm:text-3xl">
                Your details
              </h2>

              <div className="mt-8 space-y-6">
                <Field
                  id="fullName"
                  label="Full name"
                  required
                  value={values.fullName}
                  error={errors.fullName}
                  onChange={(v) => set("fullName", v)}
                  placeholder="e.g. Ananya Nair"
                  autoComplete="name"
                />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    required
                    value={values.email}
                    error={errors.email}
                    onChange={(v) => set("email", v)}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                  <Field
                    id="phone"
                    label="Phone"
                    type="tel"
                    required
                    value={values.phone}
                    error={errors.phone}
                    onChange={(v) => set("phone", v)}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="qualification"
                      className="block font-text text-[0.68rem] font-bold uppercase tracking-[0.16em] text-on-paper-dim"
                    >
                      Qualification
                    </label>
                    <select
                      id="qualification"
                      value={values.qualification}
                      onChange={(e) => set("qualification", e.target.value)}
                      className="mt-2 w-full border-2 border-ink/20 bg-paper px-4 py-3.5 font-text text-[0.95rem] transition-colors focus:border-ink"
                    >
                      {QUALIFICATIONS.map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Field
                    id="institution"
                    label="College or company"
                    value={values.institution}
                    onChange={(v) => set("institution", v)}
                    placeholder="Optional"
                    autoComplete="organization"
                  />
                </div>

                <fieldset>
                  <legend className="font-text text-[0.68rem] font-bold uppercase tracking-[0.16em] text-on-paper-dim">
                    Which domain interests you most?
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {domains.map((domain) => {
                      const active = values.domain === domain;
                      return (
                        <label
                          key={domain}
                          className={`cursor-pointer border-2 px-4 py-2.5 font-text text-[0.78rem] font-bold transition-colors ${
                            active
                              ? "border-ink bg-ink text-white"
                              : "border-ink/20 hover:border-ink"
                          }`}
                        >
                          <input
                            type="radio"
                            name="domain"
                            value={domain}
                            checked={active}
                            onChange={() => set("domain", domain)}
                            className="sr-only"
                          />
                          {domain}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="group relative mt-9 inline-flex w-full items-center justify-center gap-3 overflow-hidden bg-magenta px-8 py-5 font-text text-sm font-extrabold uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto"
              >
                <span className="relative z-10">
                  {busy ? "Reserving…" : "Complete registration"}
                </span>
                <span
                  aria-hidden
                  className="relative z-10 transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
              </button>

              <p className="mt-4 font-text text-xs text-on-paper-dim">
                Free to attend. We&apos;ll only use your details to get you into
                the event.
              </p>
            </form>
          )}
        </section>
      </main>

      <footer className="border-t-2 border-ink/85">
        <p className="mx-auto max-w-[85rem] px-5 py-6 font-text text-xs text-on-paper-dim sm:px-8 lg:px-12">
          © {event.startsAt.slice(0, 4)} {event.host}. {event.full}.
        </p>
      </footer>
    </div>
  );
}

/**
 * One labelled input, with its error wired through aria-describedby so the
 * message is announced when focus lands rather than only being visible.
 */
function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  required = false,
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-text text-[0.68rem] font-bold uppercase tracking-[0.16em] text-on-paper-dim"
      >
        {label}
        {required ? <span className="text-magenta"> *</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-2 w-full border-2 bg-paper px-4 py-3.5 font-text text-[0.95rem] transition-colors focus:border-ink ${
          error ? "border-red" : "border-ink/20"
        }`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 font-text text-xs font-bold text-red">
          {error}
        </p>
      ) : null}
    </div>
  );
}
