import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/pf/lib/seo";
import { profile } from "@/pf/data/site";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Privacy Notice",
    description: "How this AsNexa website handles information, based on its current implementation.",
    path: "/privacy",
  }),
  robots: { index: false, follow: false },
};

const sectionClass = "mt-10";
const headingClass = "font-display text-xl font-semibold tracking-tight text-text sm:text-2xl";
const bodyClass = "mt-3 space-y-3 text-sm leading-7 text-muted sm:text-base";

export default function PrivacyPage() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-6 py-24 outline-none sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
        Website information
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
        Privacy notice
      </h1>

      <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-sm leading-7 text-muted">
        <strong className="text-text">Owner and legal review required before publication.</strong>{" "}
        This is a factual implementation draft, not an approved legal policy. The responsible legal entity,
        production provider configuration, data locations, contact retention, and formal rights process have
        not been confirmed in the repository. The site owner and qualified counsel must review those items.
      </div>

      <section className={sectionClass}>
        <h2 className={headingClass}>Who operates this website</h2>
        <div className={bodyClass}>
          <p>The website identifies its operator as AsNexa Technologies. Responsible legal entity: [OWNER TO CONFIRM: legal entity name]. Registered/contact address: [OWNER TO CONFIRM: postal address].</p>
          <p>For privacy questions or requests, use [OWNER TO CONFIRM: privacy contact email]. Temporary route: [OWNER TO CONFIRM: provide an owner-approved email address before replacing this placeholder].</p>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Open questions for owner and legal review</h2>
        <div className={bodyClass}>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Owner:</strong> Confirm legal entity name and postal address. Updates “Who operates this website.”</li>
            <li><strong>Owner + dev:</strong> Confirm production vendor configuration, processors, data regions, transfers and deployed analytics/logging. Updates “Information handled” and “Service providers and transfers.”</li>
            <li><strong>Owner:</strong> Set retention/deletion periods for contact emails, D1 leads, mirrored backend records, backups and provider copies. Updates “Retention and security.”</li>
            <li><strong>Owner + legal:</strong> Provide approved privacy-request email and define verification, routing, response owner, timing and escalation. Updates “Your choices and requests.”</li>
            <li><strong>Legal:</strong> Confirm applicable rights, legal bases, limits and transfer wording for relevant markets. Updates “Why information is used,” “Your choices and requests,” and “Service providers and transfers.”</li>
            <li><strong>Owner + legal:</strong> Confirm effective date and approved change/contact process. Updates “Changes to this notice.”</li>
          </ul>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Information handled by the website</h2>
        <div className={bodyClass}>
          <p><strong className="text-text">Consultation form.</strong> The form asks for your name, email address, company or product, service interest, budget range, timeline, and project message. The request also includes its source page and technical request information used by the endpoint for origin checks and rate limiting. You can instead email or call using the details on the <Link className="text-[var(--color-accent)] underline" href="/contact">contact page</Link>.</p>
          <p><strong className="text-text">Project brief.</strong> Building, reviewing, or copying the brief happens in your browser. If you choose to send it, the brief fields (service, industry, market, project stage, goal, and timeline), your name, and email address are submitted through the contact endpoint so the team can reply.</p>
          <p><strong className="text-text">Assistant.</strong> If you use the website assistant, your current question and recent conversation history are sent to the configured language-model provider to produce a reply. The configured provider can be DeepSeek or Groq. The site may save a lead if you choose to share contact details through the assistant’s lead capture. Answered exchanges may also be logged in the configured MongoDB database so the team can review assistant responses and identify unanswered topics. Common email addresses, phone numbers, IP-like strings, payment-card numbers, and several other patterns are redacted from those logs, but this automated filtering can miss personal or sensitive information.</p>
          <p><strong className="text-text">Technical and browser information.</strong> The chat uses a signed, HTTP-only <code>chat_sid</code> cookie with a 30-day maximum age to link a conversation; server-side conversation history expires after two hours of inactivity. If MongoDB chat logging is configured, the code sets a 90-day expiry for chat log entries and may store a salted hash of the visitor IP and the browser user-agent. The code uses browser storage for theme preference, the consultation popup state, and temporary form submission retry data. Deployment-level request and security logs are controlled by hosting and are not inventoried here.</p>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Why and where information is used</h2>
        <div className={bodyClass}>
          <p>Contact details and project information are used to respond to a consultation request or a project brief you choose to send. The contact endpoint sends the enquiry through Resend and, when the Cloudflare D1 binding is available, stores a lead record there. A configured option can also mirror the enquiry to the site’s Express backend. Email and database retention periods are not established by the application code.</p>
          <p>Assistant messages are processed to generate responses. When configured, DeepSeek or Groq receives the conversation content; the site’s own knowledge retrieval runs against local website content. Chat history may be held in configured Redis or in server memory, and logs may be held in MongoDB. Production configuration, provider legal entities, processing locations, and any international transfer arrangements have not been verified.</p>
          <p>The application contains a Google Analytics measurement-ID setting and an event-tracking helper gated to production builds. This review did not locate code that loads the analytics tag, so whether analytics requests or cookies occur on a deployment must be verified there. Hosting-layer analytics and request logs are also outside the application code reviewed here.</p>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Retention, security, and choices</h2>
        <div className={bodyClass}>
          <p>The code specifies two hours of inactivity for assistant conversation history and a 90-day TTL for MongoDB assistant logs when that database is configured. It does not define how long contact emails, D1 leads, backend records, provider-side data, backups, analytics records, or hosting logs are retained. Those periods must be confirmed by the owner and relevant providers.</p>
          <p>The application includes measures such as request limits, same-origin checks, a signed chat cookie, and attempted redaction in assistant logs. These implementation details do not establish a security guarantee or certification.</p>
          <p>This draft does not state jurisdiction-specific legal rights, legal bases, deadlines, or exceptions because the applicable markets and an operational request process have not been confirmed. To raise a privacy question or request, email <a className="text-[var(--color-accent)] underline" href={`mailto:${profile.email}?subject=Privacy%20question`}>{profile.email}</a>. The owner must confirm how requests will be verified, handled, and answered before approving this notice.</p>
          <p>Please do not send patient, medical, financial-account, authentication, or other sensitive information through the form or assistant.</p>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={headingClass}>Changes to this notice</h2>
        <p className={bodyClass}>The website owner should review this notice when its data flows, vendors, or operating arrangements change. This page remains a review draft until the owner and qualified counsel approve it.</p>
      </section>
      </main>
    </>
  );
}
