"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBlogPost, errorMessage } from "@/pf/lib/api";

export default function NewBlogPost() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    date: new Date().toISOString().slice(0, 7),
    excerpt: "",
    content: "",
    categories: "",
    author: "Awais Niaz",
    published: false,
    image: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await createBlogPost({
        ...form,
        categories: form.categories
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean),
      });
      router.push("/admin/blog");
    } catch (err) {
      setError(
        errorMessage(
          err,
          "Failed to create post. Make sure the backend is running and you are signed in."
        )
      );
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">New Blog Post</h1>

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

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-zinc-400">Date (YYYY-MM)</label>
            <input
              type="text"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
              placeholder="2026-01"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-zinc-400">Author</label>
            <input
              type="text"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">
            Categories (comma separated)
          </label>
          <input
            type="text"
            value={form.categories}
            onChange={(e) => setForm({ ...form, categories: e.target.value })}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            placeholder="AI, Web, Technology"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">Excerpt *</label>
          <textarea
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            rows={3}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-400">Content (Markdown)</label>
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={10}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 font-mono text-sm text-white outline-none focus:border-violet-500"
          />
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
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
            className="rounded border-zinc-700 bg-zinc-950 text-violet-500"
          />
          <span className="text-sm text-zinc-400">Publish immediately</span>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Create Post"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/blog")}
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
