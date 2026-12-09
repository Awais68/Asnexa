"use client";

import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, GripVertical } from "lucide-react";
import { fetchSkills, createSkill, updateSkill, deleteSkill, errorMessage } from "@/pf/lib/api";
import type { AdminSkill } from "@/pf/lib/admin-types";

export default function AdminSkills() {
  const [skills, setSkills] = useState<AdminSkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<AdminSkill | null>(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    icon: "code",
    tint: "slate",
    category: "general",
    order: 0,
  });
  const [error, setError] = useState("");

  // Promise callbacks rather than async/await so the mount effect below
  // does not count as setting state synchronously.
  function load() {
    return fetchSkills()
      .then((data) => setSkills(data.skills || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  function resetForm() {
    setForm({ name: "", description: "", icon: "code", tint: "slate", category: "general", order: 0 });
    setEditing(null);
    setShowForm(false);
  }

  function startEdit(skill: AdminSkill) {
    setForm({
      name: skill.name,
      description: skill.description || "",
      icon: skill.icon || "code",
      tint: skill.tint || "slate",
      category: skill.category || "general",
      order: skill.order || 0,
    });
    setEditing(skill);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      if (editing) {
        await updateSkill(editing._id, form);
      } else {
        await createSkill(form);
      }
      resetForm();
      load();
    } catch (err) {
      setError(
        errorMessage(
          err,
          "Failed to save skill. Make sure the backend is running and you are signed in."
        )
      );
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this skill?")) return;
    try {
      await deleteSkill(id);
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
        <h1 className="text-2xl font-bold">Skills</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <Plus size={16} />
          Add Skill
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 max-w-xl space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
        >
          <h3 className="font-semibold text-white">
            {editing ? "Edit Skill" : "New Skill"}
          </h3>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">
              Description
            </label>
            <input
              type="text"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm text-zinc-400">Icon</label>
              <input
                type="text"
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-zinc-400">Tint</label>
              <select
                value={form.tint}
                onChange={(e) => setForm({ ...form, tint: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              >
                {["slate", "amber", "rose", "green", "blue", "violet", "teal", "sky"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-zinc-400">Order</label>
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

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill._id}
            className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
          >
            <div className="flex items-center gap-3">
              <GripVertical size={16} className="text-zinc-600" />
              <div>
                <p className="font-medium text-white">{skill.name}</p>
                <p className="text-xs text-zinc-500">{skill.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => startEdit(skill)}
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-blue-400"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => handleDelete(skill._id)}
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-800 hover:text-red-400"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
