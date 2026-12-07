"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProject, errorMessage } from "@/pf/lib/api";

export default function NewProject() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    category: "AI Tool",
    tags: "",
    description: "",
    href: "",
    github: "",
    image: "",
    isPrivate: false,
    order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await createProject({
        ...form,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        order: Number(form.order),
      });
      router.push("/admin/projects");
    } catch (err) {
      setError(
        errorMessage(
          err,
          "Failed to create project. Make sure the backend is running and you are signed in."
        )
      );
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  const categories = [
    "AI Tool", "Platform", "Ecommerce", "Dashboard", "DevOps", "Personal",
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">New Project</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl space-y-5 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
      >
        <div>
          <label className="mb-1 block text-sm text-zinc-400">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">Category</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            placeholder="Next.js, AI, RAG"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">
            Description *
          </label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-zinc-400">
              Live URL
            </label>
            <input
              type="url"
              value={form.href}
              onChange={(e) => setForm({ ...form, href: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-zinc-400">
              GitHub URL
            </label>
            <input
              type="url"
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">
            Image URL
          </label>
          <input
            type="url"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-zinc-400">
              Order
            </label>
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            />
          </div>
          <div className="flex items-end pb-2.5">
            <label className="flex items-center gap-2 text-sm text-zinc-400">
              <input
                type="checkbox"
                checked={form.isPrivate}
                onChange={(e) =>
                  setForm({ ...form, isPrivate: e.target.checked })
                }
                className="rounded border-zinc-700 bg-zinc-950 text-violet-500"
              />
              Private (no link shown)
            </label>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Create Project"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/projects")}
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
    </div>
  );
}
