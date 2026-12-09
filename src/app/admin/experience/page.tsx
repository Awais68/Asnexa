"use client";

import { useEffect, useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import {
  fetchExperience,
  createExperience,
  updateExperience,
  deleteExperience,
  errorMessage,
} from "@/pf/lib/api";
import type { AdminExperience } from "@/pf/lib/admin-types";

export default function AdminExperience() {
  const [entries, setEntries] = useState<AdminExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<AdminExperience | null>(null);
  const [form, setForm] = useState({
    period: "",
    role: "",
    company: "",
    description: "",
    order: 0,
  });
  const [error, setError] = useState("");

  // Promise callbacks rather than async/await so the mount effect below
  // does not count as setting state synchronously.
  function load() {
    return fetchExperience()
      .then((data) => setEntries(data.experience || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  function resetForm() {
    setForm({ period: "", role: "", company: "", description: "", order: 0 });
    setEditing(null);
    setShowForm(false);
  }

  function startEdit(entry: AdminExperience) {
    setForm({
      period: entry.period,
      role: entry.role,
      company: entry.company,
      description: entry.description,
      order: entry.order || 0,
    });
    setEditing(entry);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      if (editing) {
        await updateExperience(editing._id, form);
      } else {
        await createExperience(form);
      }
      resetForm();
      load();
    } catch (err) {
      setError(
        errorMessage(
          err,
          "Failed to save entry. Make sure the backend is running and you are signed in."
        )
      );
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this entry?")) return;
    try {
      await deleteExperience(id);
      load();
    } catch (err) {
      console.error(err);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-600 border-t-zinc-300" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Experience</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <Plus size={16} />
          Add Entry
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 max-w-xl space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
        >
          <h3 className="font-semibold text-white">
            {editing ? "Edit Experience" : "New Experience"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-zinc-400">
                Period *
              </label>
              <input
                type="text"
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
                placeholder="2025 – Present"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-zinc-400">
                Order
              </label>
              <input
                type="number"
                value={form.order}
                onChange={(e) =>
                  setForm({ ...form, order: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">Role *</label>
            <input
              type="text"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">
              Company *
            </label>
            <input
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">
              Description *
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              rows={3}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {editing ? "Update" : "Create"}
            </button>
          <button
            type="button"
            onClick={resetForm}
            className="rounded-lg border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800"
          >
            Cancel
          </button>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}
      </form>
      )}

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry._id}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-white">{entry.role}</h3>
                  <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs text-zinc-400">
                    {entry.company}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{entry.period}</p>
                <p className="mt-2 text-sm text-zinc-400">
                  {entry.description}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => startEdit(entry)}
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-blue-400"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => handleDelete(entry._id)}
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-red-400"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
