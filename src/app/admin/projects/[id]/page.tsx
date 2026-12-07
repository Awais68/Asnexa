"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchProject, updateProject, errorMessage } from "@/pf/lib/api";

export default function EditProject() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    category: "",
    tags: "",
    description: "",
    href: "",
    github: "",
    image: "",
    isPrivate: false,
    order: 0,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const project = await fetchProject(id);
        setForm({
          title: project.title,
          category: project.category,
          tags: project.tags?.join(", ") || "",
          description: project.description,
          href: project.href || "",
          github: project.github || "",
          image: project.image || "",
          isPrivate: project.isPrivate || false,
          order: project.order || 0,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await updateProject(id, {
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
          "Failed to update project. Make sure the backend is running and you are signed in."
        )
      );
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-600 border-t-zinc-300" />
      </div>
    );
  }

  const categories = [
    "AI Tool", "Platform", "Ecommerce", "Dashboard", "DevOps", "Personal",
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit Project</h1>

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
          <label className="mb-1 block text-sm text-zinc-400">Tags</label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">Description *</label>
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
            <label className="mb-1 block text-sm text-zinc-400">Live URL</label>
            <input
              type="url"
              value={form.href}
              onChange={(e) => setForm({ ...form, href: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-zinc-400">GitHub URL</label>
            <input
              type="url"
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">Image URL</label>
          <input
            type="url"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.isPrivate}
            onChange={(e) => setForm({ ...form, isPrivate: e.target.checked })}
            className="rounded border-zinc-700 bg-zinc-950 text-violet-500"
          />
          <span className="text-sm text-zinc-400">Private project</span>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Update Project"}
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
