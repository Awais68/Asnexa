// ─────────────────────────────────────────────────────────────
// The assistant's `capture_lead` tool.
//
// When a visitor shares an email or asks about pricing/hiring, DeepSeek can
// call this to save them as a lead in /admin/leads (the same `leads`
// collection and dedupe the contact form uses). Arguments come from the
// model, so they are validated like any other untrusted input.
// ─────────────────────────────────────────────────────────────

import { z } from "zod";
import type { ChatTool } from "@/pf/lib/llm";
import type { WebsiteLead } from "@/pf/lib/leads";
import { SITE_URL } from "@/pf/lib/site-url";

export const CAPTURE_LEAD = "capture_lead";

const leadArgs = z.object({
  name: z.string().trim().max(120).optional().default(""),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(200)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
  intent: z.string().trim().min(1).max(300),
});

export type LeadArgs = z.infer<typeof leadArgs>;

/** Parsed and validated tool arguments, or null when they are unusable. */
export function parseLeadArgs(raw: string): LeadArgs | null {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return null;
  }
  const parsed = leadArgs.safeParse(json);
  return parsed.success ? parsed.data : null;
}

/** Lead-capture guidance the provider appends to the system prompt when the tool is offered. */
export const LEAD_TOOL_INSTRUCTIONS = `
LEAD CAPTURE
- If the visitor asks about pricing, rates, hiring, availability or starting a project, answer from the knowledge above, then offer to have us follow up and ask for their name and email.
- Once the visitor has given an email address in this conversation, call ${CAPTURE_LEAD} exactly once with their name (empty if not given), that email, and a one-line intent summarising what they want.
- Never invent or guess an email. Never call ${CAPTURE_LEAD} without one.
- Only say their details were saved after ${CAPTURE_LEAD} returned "ok". If it returned an error, or you did not call it, never say or imply their details were saved, recorded or passed on.
- When the tool reports success, say so plainly: "Got it. We'll reply within 1 business day."
- When it reports an error, never say anything was saved. Say: "Drop your details in the contact form and we'll reply within 1 business day." (the form is at ${SITE_URL}/contact).`;

/**
 * Used when the answering model can't call ${CAPTURE_LEAD} (a fallback model
 * without function calling), so it never claims a lead was saved.
 */
export const LEAD_TOOL_UNAVAILABLE_INSTRUCTIONS = `
CONTACT DETAILS
- You cannot save contact details in this conversation. Never say or imply that you saved, recorded, stored or passed on the visitor's name, email or request.
- If the visitor wants Awais to follow up, or shares an email address, say you can't save contact details here and ask them to use the contact form at ${SITE_URL}/contact or email asnexatechnologies@gmail.com.`;

/** Used once this conversation already produced a lead, so the tool is no longer offered. */
export const LEAD_ALREADY_CAPTURED_INSTRUCTIONS = `
CONTACT DETAILS
- The visitor's contact details were already saved earlier in this conversation; Awais will follow up by email.
- You cannot save new or changed contact details. Never say or imply that you saved anything new; for changes, ask them to use the contact form at ${SITE_URL}/contact.`;

/**
 * Builds the tool for one request. `save` records the lead and `onCaptured`
 * fires once a lead was accepted, so the route can tell the widget and stop
 * offering the tool for the rest of the conversation.
 */
export function createLeadTool({
  question,
  save,
  onCaptured,
}: {
  /** The visitor's message that led to the call, kept with the lead. */
  question: string;
  /** Resolves false when the lead could not be stored. */
  save: (lead: WebsiteLead) => Promise<boolean>;
  onCaptured: (lead: LeadArgs) => void;
}): ChatTool {
  return {
    name: CAPTURE_LEAD,
    description:
      "Save the visitor as a lead so the studio can follow up by email. Only call after the visitor has given their email address.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string", description: "Visitor's name, or empty if not given." },
        email: { type: "string", description: "Email address the visitor gave." },
        intent: {
          type: "string",
          description: "One line: what the visitor wants (e.g. 'Quote for a Next.js SaaS MVP').",
        },
      },
      required: ["email", "intent"],
    },
    instructions: LEAD_TOOL_INSTRUCTIONS,
    unavailableInstructions: LEAD_TOOL_UNAVAILABLE_INSTRUCTIONS,
    async execute(raw) {
      const lead = parseLeadArgs(raw);
      if (!lead) return "error: a valid email and intent are required; ask the visitor for them";
      const saved = await save({
        name: lead.name || "Chat visitor",
        email: lead.email,
        subject: `AI assistant: ${lead.intent}`.slice(0, 200),
        message: `${lead.intent}\n\nVisitor's message: ${question}`.slice(0, 5000),
        service: "",
      });
      if (!saved) {
        return "error: the lead was not saved; ask the visitor to use the contact form at /contact or email asnexatechnologies@gmail.com";
      }
      onCaptured(lead);
      return "ok: lead saved, the studio will reply by email within 1 business day";
    },
  };
}
