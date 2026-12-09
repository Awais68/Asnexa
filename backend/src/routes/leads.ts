import { Router, Request } from "express";
import { FilterQuery } from "mongoose";
import {
  Lead,
  ILead,
  EDITABLE_FIELDS,
  PROGRESS_STAGES,
  ProgressStage,
} from "../models/Lead";
import { authenticate } from "../middleware/auth";
import { validateObjectId } from "../middleware/validateObjectId";
import { asyncHandler } from "../utils/asyncHandler";

/**
 * Lead management API for the admin panel (/admin/leads). Every route is
 * admin-only.
 *
 * GET    /api/leads             list  ?search&progress=a,b&team&service&from&to
 *                                     &minBudget&maxBudget&page&limit&sort&dir
 * GET    /api/leads/stats       { total, byProgress } over the same filters
 * GET    /api/leads/export      CSV of the filtered set, ?columns=a,b
 * GET    /api/leads/:id/related earlier leads with the same email or company
 * POST   /api/leads             create
 * PATCH  /api/leads/:id         partial update
 * DELETE /api/leads/:id         delete
 */

const router = Router();
router.use(authenticate);
router.param("id", validateObjectId);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LIMIT = 100;
const SORTABLE: Record<string, string> = {
  name: "name",
  email: "email",
  company: "company",
  service: "service",
  progress: "progress",
  teamAssigned: "teamAssigned",
  budget: "budgetValue",
  createdAt: "createdAt",
  updatedAt: "updatedAt",
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function buildFilter(q: Request["query"]): FilterQuery<ILead> {
  const filter: FilterQuery<ILead> = {};

  const search = str(q.search);
  if (search) {
    const re = new RegExp(escapeRegex(search), "i");
    filter.$or = ["name", "email", "phone", "company", "subject", "message", "remarks"].map(
      (field) => ({ [field]: re })
    );
  }

  const stages = str(q.progress)
    .split(",")
    .filter((s): s is ProgressStage => (PROGRESS_STAGES as readonly string[]).includes(s));
  if (stages.length) filter.progress = { $in: stages };

  const team = str(q.team);
  if (team) filter.teamAssigned = new RegExp(escapeRegex(team), "i");

  const service = str(q.service);
  if (service) filter.service = service;

  const from = str(q.from);
  const to = str(q.to);
  if (from || to) {
    const range: Record<string, Date> = {};
    if (from && !Number.isNaN(Date.parse(from))) range.$gte = new Date(from);
    if (to && !Number.isNaN(Date.parse(to))) {
      // A date-only "to" means the whole of that day.
      const end = new Date(to);
      if (/^\d{4}-\d{2}-\d{2}$/.test(to)) end.setUTCHours(23, 59, 59, 999);
      range.$lte = end;
    }
    if (Object.keys(range).length) filter.createdAt = range;
  }

  const min = parseFloat(str(q.minBudget));
  const max = parseFloat(str(q.maxBudget));
  if (!Number.isNaN(min) || !Number.isNaN(max)) {
    const range: Record<string, number> = {};
    if (!Number.isNaN(min)) range.$gte = min;
    if (!Number.isNaN(max)) range.$lte = max;
    filter.budgetValue = range;
  }

  return filter;
}

/** Only known fields, trimmed; returns an error message for invalid input. */
function pickFields(body: unknown, partial: boolean) {
  const input = (body ?? {}) as Record<string, unknown>;
  const data: Record<string, string> = {};
  for (const key of EDITABLE_FIELDS) {
    if (key in input) data[key] = str(input[key]);
  }

  if (!partial || "name" in data) {
    if (!data.name) return { error: "Name is required." };
  }
  if (!partial || "email" in data) {
    if (!EMAIL_RE.test(data.email ?? "")) return { error: "A valid email is required." };
  }
  if ("progress" in data && !(PROGRESS_STAGES as readonly string[]).includes(data.progress)) {
    return { error: "Unknown progress stage." };
  }
  return { data };
}

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const filter = buildFilter(req.query);
    const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(str(req.query.limit), 10) || 25));
    const page = Math.max(1, parseInt(str(req.query.page), 10) || 1);
    const sortField = SORTABLE[str(req.query.sort)] ?? "createdAt";
    const dir = str(req.query.dir) === "asc" ? 1 : -1;

    const [items, total] = await Promise.all([
      Lead.find(filter)
        .sort({ [sortField]: dir, _id: dir })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Lead.countDocuments(filter),
    ]);

    res.json({ items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
  })
);

router.get(
  "/stats",
  asyncHandler(async (req, res) => {
    const filter = buildFilter(req.query);
    const groups = await Lead.aggregate<{ _id: string; count: number }>([
      { $match: filter },
      { $group: { _id: "$progress", count: { $sum: 1 } } },
    ]);
    const byProgress: Record<string, number> = {};
    let total = 0;
    for (const g of groups) {
      byProgress[g._id] = g.count;
      total += g.count;
    }
    res.json({ total, byProgress });
  })
);

const CSV_COLUMNS: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  company: "Company",
  subject: "Subject",
  service: "Requested service",
  message: "Message",
  progress: "Progress",
  teamAssigned: "Team assigned",
  budget: "Budget",
  remarks: "Remarks",
  createdAt: "Received",
};

/** Quotes a CSV cell and defuses spreadsheet formulas (=, +, -, @). */
function csvCell(value: unknown) {
  let s = value instanceof Date ? value.toISOString() : String(value ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

router.get(
  "/export",
  asyncHandler(async (req, res) => {
    const requested = str(req.query.columns).split(",").filter((c) => c in CSV_COLUMNS);
    const columns = requested.length ? requested : Object.keys(CSV_COLUMNS);
    const leads = await Lead.find(buildFilter(req.query)).sort({ createdAt: -1 }).limit(10_000).lean();

    const rows = [
      columns.map((c) => csvCell(CSV_COLUMNS[c])).join(","),
      ...leads.map((l) =>
        columns.map((c) => csvCell((l as unknown as Record<string, unknown>)[c])).join(",")
      ),
    ];

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`
    );
    res.send(`\uFEFF${rows.join("\r\n")}`);
  })
);

router.get(
  "/:id/related",
  asyncHandler(async (req, res) => {
    const lead = await Lead.findById(req.params.id).lean();
    if (!lead) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }
    const or: FilterQuery<ILead>[] = [{ email: lead.email }];
    if (lead.company) {
      or.push({ company: new RegExp(`^${escapeRegex(lead.company)}$`, "i") });
    }
    const items = await Lead.find({ _id: { $ne: lead._id }, $or: or })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();
    res.json({ items });
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { data, error } = pickFields(req.body, false);
    if (error || !data) {
      res.status(400).json({ error });
      return;
    }
    const lead = await Lead.create({ ...data, source: "manual" });
    res.status(201).json(lead);
  })
);

router.patch(
  "/:id",
  asyncHandler(async (req, res) => {
    const { data, error } = pickFields(req.body, true);
    if (error || !data) {
      res.status(400).json({ error });
      return;
    }
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }
    lead.set(data);
    await lead.save();
    res.json(lead);
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }
    res.json({ message: "Lead deleted" });
  })
);

export default router;
