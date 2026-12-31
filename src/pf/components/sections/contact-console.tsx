"use client";

import { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { AlertCircle, ArrowRight, CalendarCheck, CheckCircle2, Clock3, FileText, Loader2, Mail, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { Github, Linkedin } from "@/pf/lib/brand-icons";
import { profile, services } from "@/pf/data/site";
import { LocalTime } from "@/pf/components/local-time";
import { sendMessage } from "@/pf/lib/contact";
import { trackEvent, trackFormStart, trackFormSubmit, trackFormSuccess } from "@/pf/lib/track";
import { Magnetic } from "@/pf/components/motion/gsap-fx";
import { cn } from "@/pf/lib/utils";

const BUDGETS = ["< $2k", "$2k – $5k", "$5k – $15k", "$15k+", "Not sure yet"];
const TIMELINES = ["ASAP", "2–4 weeks", "1–3 months", "Just exploring"];

const EASE = [0.22, 1, 0.36, 1] as const;

/** What a visitor actually gets by sending the form, no vague promises. */
const PROMISES = [
  {
    icon: Clock3,
    title: "Reply Within 1 Business Day",
    body: "Every message is read by a person on our team, not a funnel. You get a real answer, including when the honest answer is “this isn't a fit”.",
  },
  {
    icon: FileText,
    title: "A Written Spec Before Code",
    body: "The first deliverable is a document: scope, architecture, and what is explicitly out of scope. You approve it before anything is built.",
  },
  {
    icon: ShieldCheck,
    title: "No Pitch Deck, No Lock-In",
    body: "The consultation is 30 minutes of scoping. If an off-the-shelf tool solves it cheaper, we will tell you that instead of selling a build.",
  },
];

/** The three steps between sending the form and starting work. */
const STEPS = [
  {
    n: "01",
    title: "You Send the Brief",
    body: "The form below takes about ninety seconds. The more concrete the workflow, the sharper the first reply.",
  },
  {
    n: "02",
    title: "We Scope It Live",
    body: "A 30-minute call to pin down what the system must do, what it must never do, and where a human stays in the loop.",
  },
  {
    n: "03",
    title: "You Get the Spec",
    body: "A written scope with architecture, milestones, and a fixed price. Build starts only once you sign off on it.",
  },
];

export function ContactConsole() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-36">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_5%,transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-50" />

        <div className="relative mx-auto grid max-w-[1560px] grid-cols-1 gap-12 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12">
          <IntroPanel />
          <ConsultationForm />
        </div>
      </section>

      <PromiseGrid />
      <ProcessStrip />
    </>
  );
}

/* ------------------------------------------------------------------ *
 * IntroPanel: the pitch column beside the form.
 * ------------------------------------------------------------------ */
function IntroPanel() {
  return (
    <m.div
      // Keep the LCP copy visible in server HTML and at first paint. An
      // opacity-zero entrance waits for hydration before this panel can count
      // as the largest contentful paint on mobile.
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="lg:pt-6"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5">
        <span className="status-dot h-2 w-2 rounded-full bg-[var(--color-online)]" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
          {profile.availability}
        </span>
      </span>

      <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
        Book a Free
        <br />
        <span className="text-[var(--color-accent)]">Consultation</span>
      </h1>

      <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--color-text-muted)]">
        Thirty minutes to work out what should be automated, what it realistically
        costs, and whether AI is even the right answer for it. No slides, no
        obligation. You leave with a plan whether or not you hire us.
      </p>

      <LocalTime />

      {/* Direct channels, for people who would rather skip the form */}
      <div className="mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
          Or reach us directly
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ChannelCard
            icon={Mail}
            label="Email"
            value={profile.email}
            href={`mailto:${profile.email}?subject=Free%20Consultation%20Request`}
          />
          <ChannelCard
            icon={Phone}
            label="Phone"
            value={profile.phone}
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
          />
          <ChannelCard
            icon={Linkedin}
            label="LinkedIn"
            value="in/awaisniaz-dev"
            href={profile.social.linkedin}
            external
          />
          <ChannelCard
            icon={Github}
            label="GitHub"
            value="@Awais68"
            href={profile.social.github}
            external
          />
        </div>
      </div>

      {/* What I help with */}
      <div className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
          <MessageSquare className="h-3.5 w-3.5" />
          Good reasons to get in touch
        </p>
        <ul className="mt-4 space-y-2.5">
          {[
            "A repetitive workflow your team runs by hand every week",
            "An AI agent or Digital FTE you want scoped honestly",
            "A Next.js SaaS product that needs building or rescuing",
            "An architecture review before you commit budget",
          ].map((line) => (
            <li
              key={line}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              {line}
            </li>
          ))}
        </ul>
      </div>
    </m.div>
  );
}

function ChannelCard({
  icon: Icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex min-h-11 items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 transition-colors hover:border-[var(--color-accent)]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-accent)] transition-colors group-hover:border-[var(--color-accent)]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
          {label}
        </span>
        <span className="block truncate text-sm text-[var(--color-text)]">
          {value}
        </span>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ *
 * ConsultationForm: the booking panel.
 * ------------------------------------------------------------------ */
function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [interest, setInterest] = useState(services[0]?.title ?? "");
  const [budget, setBudget] = useState(BUDGETS[2]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [charCount, setCharCount] = useState(0);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // Honeypot: bots fill it, people never see it.
    if ((form.elements.namedItem("website") as HTMLInputElement)?.value) return;

    setStatus("sending");
    const value = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement)
        ?.value ?? "";

    trackFormSubmit({
      formId: "contact_console",
      service: interest,
      budget,
    });

    try {
      await sendMessage({
        name: value("name"),
        email: value("email"),
        subject: `Free consultation: ${interest}`,
        message: [
          `Company: ${value("company") || "—"}`,
          `Interested in: ${interest}`,
          `Budget: ${budget}`,
          `Timeline: ${timeline}`,
          "",
          value("message"),
        ].join("\n"),
        company: value("company"),
        service: interest,
        budget,
      });
      trackEvent("consultation_request", {
        service: interest,
        source: "contact_page",
      });
      trackFormSuccess({
        formId: "contact_console",
        service: interest,
        source: "contact_page",
      });
      setStatus("sent");
      form.reset();
      setCharCount(0);
    } catch {
      setStatus("error");
    }
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
      /* Anchor target for "Request a Consultancy Session" in the nav, so the
         CTA lands on the form itself rather than the top of the page. */
      id="consultation-form"
      className="relative scroll-mt-32"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-2)] to-transparent" />

        {/* Panel header reads like a terminal status line */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] px-6 py-4 sm:px-8">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
            <CalendarCheck className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            Consultation request
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-online)]">
            Open
          </span>
        </div>

        <AnimatePresence mode="wait">
          {status === "sent" ? (
            <m.div
              key="sent"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center px-8 py-20 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-online)]/30 bg-[var(--color-online)]/10">
                <CheckCircle2 className="h-8 w-8 text-[var(--color-online)]" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold">
                Request Received
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
                We&apos;ll reply to your email within 1 business day with a
                couple of time slots and a first read on the problem.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-8 min-h-11 rounded-full border border-[var(--color-border)] px-6 font-mono text-xs uppercase tracking-wider transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                Send another request
              </button>
            </m.div>
          ) : (
            <m.form
              key="form"
              onSubmit={handleSubmit}
              onFocus={() => trackFormStart("contact_console")}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 px-6 py-7 sm:px-8 sm:py-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TextField label="Your name" name="name" autoComplete="name" />
                <TextField
                  label="Email address"
                  name="email"
                  type="email"
                  autoComplete="email"
                />
              </div>

              <TextField
                label="Company or product"
                name="company"
                required={false}
                autoComplete="organization"
                placeholder="Optional"
              />

              <ChipGroup
                label="What do you need built?"
                options={services.map((s) => s.title)}
                value={interest}
                onChange={setInterest}
              />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <ChipGroup
                  label="Budget range"
                  options={BUDGETS}
                  value={budget}
                  onChange={setBudget}
                  tone="secondary"
                />
                <ChipGroup
                  label="Timeline"
                  options={TIMELINES}
                  value={timeline}
                  onChange={setTimeline}
                  tone="secondary"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="message"
                    className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]"
                  >
                    What runs manually today that shouldn&apos;t?
                  </label>
                  <span
                    className={cn(
                      "font-mono text-[10px] tabular-nums transition-colors",
                      charCount > 700
                        ? "text-[var(--color-accent-2)]"
                        : "text-[var(--color-text-faint)]",
                    )}
                  >
                    {charCount}/800
                  </span>
                </div>
                <textarea
                  required
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={800}
                  onChange={(e) => setCharCount(e.target.value.length)}
                  placeholder="The more concrete, the better: who does it, how often, and what breaks."
                  className={cn(inputClass, "resize-none")}
                />
              </div>

              <input
                type="text"
                name="website"
                aria-label="Leave this field empty"
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
              />

              <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                We use the details you provide to respond to your enquiry. The request is sent through our email
                provider and may be stored in our lead database. See the{" "}
                <Link href="/privacy" className="text-[var(--color-accent)] underline underline-offset-2 hover:no-underline">
                  privacy notice
                </Link>{" "}
                for information about this form and the website assistant.
              </p>

              {status === "error" && (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs leading-relaxed text-danger"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Could not send right now.{" "}
                    <a
                      href={`mailto:${profile.email}?subject=Free%20Consultation%20Request`}
                      className="underline hover:no-underline"
                    >
                      Email {profile.email}
                    </a>{" "}
                    directly, or try again in a moment.
                  </span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Magnetic strength={0.22}>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-[var(--color-accent-fill)] px-7 font-mono text-xs uppercase tracking-wider text-[var(--color-on-accent)] transition-colors hover:bg-[var(--color-accent-fill-hover)] disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        Book a Free Consultation
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </Magnetic>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
                  Reply within 1 business day
                </span>
              </div>
            </m.form>
          )}
        </AnimatePresence>
      </div>
    </m.div>
  );
}

/* ------------------------------------------------------------------ *
 * Form primitives.
 * ------------------------------------------------------------------ */
const inputClass =
  "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition-all placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]";

function TextField({
  label,
  name,
  type = "text",
  required = true,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]"
      >
        {label}
        {!required && (
          <span className="ml-1 normal-case text-[var(--color-text-muted)]">
            (optional)
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClass}
      />
    </div>
  );
}

function ChipGroup({
  label,
  options,
  value,
  onChange,
  tone = "primary",
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (next: string) => void;
  tone?: "primary" | "secondary";
}) {
  return (
    <div role="group" aria-label={label}>
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors",
                selected
                  ? tone === "primary"
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                    : "border-[var(--color-accent-2)] bg-[var(--color-accent-2-soft)] text-[var(--color-accent-2)]"
                  : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/50",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * PromiseGrid: what the visitor gets in return.
 * ------------------------------------------------------------------ */
function PromiseGrid() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-16 lg:py-20">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
          What you get back
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROMISES.map(({ icon: Icon, title, body }, i) => (
            <m.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-accent)]/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-accent)]">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-lg font-semibold">
                {title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {body}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * ProcessStrip: the three steps after the form.
 * ------------------------------------------------------------------ */
function ProcessStrip() {
  return (
    <section className="border-t border-[var(--color-border)] py-16 lg:py-20">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
          What happens next
        </p>
        <ol className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-3">
          {STEPS.map(({ n, title, body }, i) => (
            <m.li
              key={n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
              className="relative bg-[var(--color-surface)] p-7"
            >
              <span className="font-mono text-3xl font-medium tabular-nums text-[var(--color-accent)]">
                {n}
              </span>
              <h2 className="mt-3 font-display text-lg font-semibold">
                {title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {body}
              </p>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
