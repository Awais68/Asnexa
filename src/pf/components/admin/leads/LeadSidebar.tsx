"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  CalendarClock,
  Mail,
  Phone,
  Tag,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import Avatar from "./Avatar";
import { StageChip } from "./ProgressBadge";
import { leadsApi, type Lead } from "@/pf/lib/leads-api";
import { formatDate, formatDateTime } from "./leadColumns";

/**
 * Client details panel: the selected lead, plus every earlier enquiry from the
 * same email address or company.
 *
 * The history is the reason this panel exists. Someone who has written in four
 * times is a different conversation from a first-time enquiry, and the table
 * alone never shows that.
 */

type FieldProps = {
  icon: LucideIcon;
  label: string;
  value?: string;
  href?: string | null;
};

function Field({ icon: Icon, label, value, href }: FieldProps) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2.5 py-2">
      <Icon size={15} className="mt-0.5 shrink-0 text-text-faint" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-faint">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="focus-ring block break-words text-sm text-accent underline-offset-2 hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="break-words text-sm text-text">{value}</p>
        )}
      </div>
    </div>
  );
}

type LeadSidebarProps = {
  lead: Lead | null;
  onClose: () => void;
  onSelect: (lead: Lead) => void;
};

export default function LeadSidebar({ lead, onClose, onSelect }: LeadSidebarProps) {
  // The fetched list is stored with the id it belongs to, so "still loading"
  // is derived rather than tracked. A separate loading flag would have to be
  // flipped before the request starts, which means setting state inside the
  // effect body and re-rendering twice per selection.
  const [fetched, setFetched] = useState<{ id: string | null; items: Lead[] }>({
    id: null,
    items: [],
  });
  const leadId = lead?._id || null;
  const loadingRelated = Boolean(leadId) && fetched.id !== leadId;
  const related = fetched.id === leadId ? fetched.items : [];

  useEffect(() => {
    if (!leadId) return undefined;
    const controller = new AbortController();
    leadsApi
      .related(leadId, controller.signal)
      .then((data) => setFetched({ id: leadId, items: data.items || [] }))
      .catch((err) => {
        if (err?.name === "AbortError") return;
        setFetched({ id: leadId, items: [] });
      });
    return () => controller.abort();
  }, [leadId]);

  if (!lead) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-surface-hover text-text-faint">
          <UserRound size={20} aria-hidden="true" />
        </span>
        <p className="mt-4 text-sm font-medium text-text">No lead selected</p>
        <p className="mt-1 text-sm leading-relaxed text-text-muted">
          Pick a row to see the full enquiry and anything else this person or company has sent.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start gap-3 border-b border-border p-5">
        <Avatar name={lead.name} email={lead.email} size="lg" />
        <div className="min-w-0 flex-1 pt-1">
          <h2 className="truncate font-display text-lg font-semibold text-text">
            {lead.name || "Unnamed lead"}
          </h2>
          {lead.company && <p className="truncate text-sm text-text-muted">{lead.company}</p>}
          <div className="mt-2">
            <StageChip stage={lead.progress} />
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details panel"
          className="focus-ring -mr-1 -mt-1 rounded-lg p-1.5 text-text-faint transition-colors hover:bg-surface-hover hover:text-text xl:hidden"
        >
          <X size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
        <div className="divide-y divide-border/70">
          <Field icon={Mail} label="Email" value={lead.email} href={`mailto:${lead.email}`} />
          <Field
            icon={Phone}
            label="Phone"
            value={lead.phone}
            href={lead.phone ? `tel:${lead.phone.replace(/\s/g, "")}` : null}
          />
          <Field icon={Building2} label="Company" value={lead.company} />
          <Field icon={Tag} label="Requested service" value={lead.service} />
          <Field icon={CalendarClock} label="Received" value={formatDateTime(lead.createdAt)} />
        </div>

        {lead.subject && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-faint">
              Subject
            </p>
            <p className="mt-1 text-sm text-text">{lead.subject}</p>
          </div>
        )}

        {lead.message && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-faint">
              Message
            </p>
            <p className="mt-1.5 whitespace-pre-wrap break-words rounded-xl bg-surface-hover p-3 text-sm leading-relaxed text-text-muted">
              {lead.message}
            </p>
          </div>
        )}

        {lead.remarks && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-faint">
              Internal remarks
            </p>
            <p className="mt-1.5 whitespace-pre-wrap break-words rounded-xl border border-[color-mix(in_srgb,var(--color-highlight)_25%,transparent)] bg-[color-mix(in_srgb,var(--color-highlight)_7%,transparent)] p-3 text-sm leading-relaxed text-text-muted">
              {lead.remarks}
            </p>
          </div>
        )}

        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-faint">
            Previous enquiries
          </p>

          {loadingRelated ? (
            <p className="mt-2 text-sm text-text-faint">Looking…</p>
          ) : related.length === 0 ? (
            <p className="mt-2 text-sm text-text-faint">
              First time this person or company has written in.
            </p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {related.map((r) => (
                <li key={r._id}>
                  <button
                    type="button"
                    onClick={() => onSelect(r)}
                    className="focus-ring w-full rounded-xl border border-border p-2.5 text-left transition-colors hover:border-accent/40 hover:bg-surface-hover"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-text">
                        {r.subject || r.service || "Enquiry"}
                      </span>
                      <span className="shrink-0 text-xs text-text-faint">
                        {formatDate(r.createdAt)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <StageChip stage={r.progress} />
                      {r.budget && <span className="text-xs text-text-faint">{r.budget}</span>}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
