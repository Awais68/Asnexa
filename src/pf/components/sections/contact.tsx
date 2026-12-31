"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Send, CheckCircle, Calendar, ArrowRight, AlertCircle, ChevronDown } from "lucide-react";
import { Github, Linkedin, Twitter, Instagram, Facebook, Medium } from "@/pf/lib/brand-icons";
import { profile, services, socialLinks } from "@/pf/data/site";
import { Button, buttonVariants } from "@/pf/components/ui/button";
import { Reveal } from "@/pf/components/reveal";
import { LocalTime } from "@/pf/components/local-time";
import { sendMessage } from "@/pf/lib/contact";
import { trackEvent, trackFormStart, trackFormSubmit, trackFormSuccess } from "@/pf/lib/track";
import { m } from "framer-motion";

const socialIconMap: Record<string, typeof Github> = {
  "in/awaisniaz-dev": Linkedin,
  "@Awais68": Github,
  "@AwaisNiaz1709": Twitter,
  "@awaisshaikh0002": Instagram,
  "Awais Shaikh": Facebook,
  "@asnexatechnologies": Medium,
};

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [subject, setSubject] = useState("");
  const [senderName, setSenderName] = useState("");
  const [charCount, setCharCount] = useState(0);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const honeypot = (
      form.elements.namedItem("website") as HTMLInputElement
    )?.value;
    if (honeypot) return;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject:
        (form.elements.namedItem("subject") as HTMLInputElement).value ||
        subject,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };
    trackFormSubmit({
      formId: "contact_section",
      service: subject || "General",
    });
    try {
      await sendMessage(data);
      trackEvent("contact_form_submit", { service: subject || "General" });
      trackFormSuccess({
        formId: "contact_section",
        service: subject || "General",
        source: "contact_section",
      });
      setSenderName(data.name.trim());
      setStatus("sent");
      form.reset();
      setSubject("");
      setCharCount(0);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--color-border)] py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.15]" />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-20 xl:px-24">
        <StatusBar />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="space-y-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
                  Communications
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold">
                  {profile.name}
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {profile.founderLine} Based in {profile.location}, serving
                  clients worldwide.
                </p>
                <LocalTime />
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}?subject=Project%20Inquiry%20-%20${encodeURIComponent(profile.name)}`}
                  className={buttonVariants({ variant: "primary", size: "sm" })}
                >
                  <Calendar className="h-4 w-4" />
                  Book a free call
                </a>
                <a
                  href={`mailto:${profile.email}?subject=Project%20Inquiry`}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  <Mail className="h-4 w-4" />
                  Email directly
                </a>
              </div>

              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4">
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
                  WHAT I HELP WITH
                </p>
                <ul className="space-y-1.5 text-sm text-[var(--color-text-muted)]">
                  <li className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                    Digital FTEs (AI employees)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                    Custom AI agents &amp; automations
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                    Next.js SaaS products
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                    {profile.availability}
                  </li>
                </ul>
              </div>

              <dl className="space-y-4 text-sm">
                <ContactRow
                  icon={MapPin}
                  label="Location"
                  value={profile.location}
                />
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                />
                <ContactRow
                  icon={Phone}
                  label="Phone"
                  value={profile.phone}
                  href={`tel:${profile.phone}`}
                />
              </dl>

              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
                  Find me online
                </p>
                <div className="flex gap-2">
                  {socialLinks.map(({ label, handle, href }) => {
                    const Icon = socialIconMap[handle];
                    return (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={label}
                        aria-label={`${label} (${handle}), opens in a new tab`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
              {status === "sent" ? (
                <SuccessMessage name={senderName} onReset={() => setStatus("idle")} />
              ) : (
                <>
                  <div className="mb-6">
                    <h3 className="font-display text-xl font-semibold text-[var(--color-text)]">
                      Connect With Me
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                      Have a project in mind or want to discuss opportunities?
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    onFocus={() => trackFormStart("contact_section")}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="service"
                        className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]"
                      >
                        I need help with
                      </label>
                      <div className="relative">
                        <select
                          id="service"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full appearance-none rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 pr-10 text-sm outline-none transition-all focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]"
                        >
                          <option value="">Select a service...</option>
                          {services.map((s) => (
                            <option key={s.slug} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Other">Something else</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-faint)]" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field label="Your name" name="name" />
                      <Field label="Email address" name="email" type="email" />
                    </div>

                    <Field label="Subject" name="subject" />

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label
                          htmlFor="message"
                          className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]"
                        >
                          Message
                        </label>
                        <span
                          className={`font-mono text-[10px] transition-colors ${
                            charCount > 450
                              ? "text-[var(--color-accent-2)]"
                              : "text-[var(--color-text-faint)]"
                          }`}
                        >
                          {charCount}/500
                        </span>
                      </div>
                      <textarea
                        required
                        rows={5}
                        id="message"
                        name="message"
                        maxLength={500}
                        onChange={(e) => setCharCount(e.target.value.length)}
                        className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition-all focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]"
                      />
                    </div>

                    {/* Honeypot: hidden from people, tempting to bots. Needs an
                        accessible name so it isn't an unlabelled form field. */}
                    <input
                      type="text"
                      name="website"
                      aria-label="Leave this field empty"
                      aria-hidden="true"
                      className="absolute -left-[9999px]"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                      We use your details to respond to your message. The request is sent through our email provider and may be stored in our lead database. Read the <Link href="/privacy" className="text-[var(--color-accent)] underline">privacy notice</Link>.
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <Button
                        type="submit"
                        size="lg"
                        className="group"
                        disabled={status === "sending"}
                      >
                        {status === "sending" ? (
                          <>
                            <m.span
                              animate={{ rotate: 360 }}
                              transition={{
                                repeat: Infinity,
                                duration: 1,
                                ease: "linear",
                              }}
                              className="inline-flex"
                            >
                              <Send className="h-4 w-4" />
                            </m.span>
                            Sending
                          </>
                        ) : status === "error" ? (
                          <>
                            <AlertCircle className="h-4 w-4" />
                            Failed, try again
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            Send message
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </>
                        )}
                      </Button>

                    </div>

                    {status === "error" && (
                      <m.p
                        role="alert"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-danger"
                      >
                        Something went wrong.{" "}
                        <a
                          href={`mailto:${profile.email}?subject=Contact%20Form%20Error`}
                          className="underline hover:no-underline"
                        >
                          Email me directly
                        </a>{" "}
                        or try again.
                      </m.p>
                    )}
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StatusBar() {
  return (
    <div className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-online)] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-online)]" />
        </span>
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text)]">
          Available for projects
        </span>
        <span className="hidden rounded-md border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)] sm:inline-block">
          {profile.availability}
        </span>
      </div>
      <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-400">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Online
      </div>
    </div>
  );
}

function SuccessMessage({ name, onReset }: { name: string; onReset: () => void }) {
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-12 text-center"
    >
      <m.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-online)]/30 bg-[var(--color-online)]/10"
      >
        <CheckCircle className="h-8 w-8 text-[var(--color-online)]" />
      </m.div>
      <h4 className="font-display text-2xl font-semibold text-[var(--color-text)]">
        Message Sent!
      </h4>
      <p className="mt-2 max-w-xs text-sm text-[var(--color-text-muted)]">
        Thanks for reaching out
        {name && (
          <>
            ,{` `}
            <span className="text-[var(--color-accent)]">{name}</span>
          </>
        )}
        . I&apos;ll get back to you promptly.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-8"
        onClick={onReset}
      >
        Send another message
      </Button>
    </m.div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  // A <dl> may only contain <dt>/<dd> pairs or a single <div> wrapping them,
  // an <a> in between makes the list invalid, so the link goes inside instead.
  const inner = (
    <span className="group flex min-h-11 items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-accent)] transition-colors group-hover:border-[var(--color-accent)]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">{value}</span>
    </span>
  );

  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd className="truncate text-sm text-[var(--color-text)]">
        {href ? (
          <a href={href} className="block">
            {inner}
          </a>
        ) : (
          inner
        )}
      </dd>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]"
      >
        {label}
      </label>
      <input
        required
        type={type}
        name={name}
        id={name}
        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition-all focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]"
      />
    </div>
  );
}


