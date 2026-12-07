"use client";

import { useEffect, useState } from "react";
import { fetchServices, updateService, errorMessage } from "@/pf/lib/api";
import type { AdminService } from "@/pf/lib/admin-types";

export default function AdminServices() {
  const [services, setServices] = useState<AdminService[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    description: "",
    shortDescription: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Promise callbacks rather than async/await so the mount effect below
  // does not count as setting state synchronously.
  function load() {
    return fetchServices()
      .then((data) => setServices(data.services || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(service: AdminService) {
    setEditing(service.slug);
    setForm({
      title: service.title,
      subtitle: service.subtitle,
      description: service.description,
      shortDescription: service.shortDescription,
    });
  }

  function cancelEdit() {
    setEditing(null);
    setForm({ title: "", subtitle: "", description: "", shortDescription: "" });
  }

  async function handleSave(slug: string) {
    setError("");
    setSaving(true);
    try {
      await updateService(slug, form);
      cancelEdit();
      load();
    } catch (err) {
      setError(
        errorMessage(
          err,
          "Failed to save service. Make sure the backend is running and you are signed in."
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

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Services</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Edit service card information
        </p>
      </div>

      <div className="space-y-4">
        {services.map((service) => (
          <div
            key={service._id}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
          >
            {editing === service.slug ? (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm text-zinc-400">
                      Title
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-zinc-400">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={form.subtitle}
                      onChange={(e) =>
                        setForm({ ...form, subtitle: e.target.value })
                      }
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm text-zinc-400">
                    Short Description
                  </label>
                  <textarea
                    value={form.shortDescription}
                    onChange={(e) =>
                      setForm({ ...form, shortDescription: e.target.value })
                    }
                    rows={2}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-zinc-400">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    rows={4}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white outline-none focus:border-violet-500"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleSave(service.slug)}
                    disabled={saving}
                    className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                  <button
                    onClick={cancelEdit}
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
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{service.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    /services/{service.slug}
                  </p>
                  <p className="mt-2 text-sm text-zinc-400 line-clamp-2">
                    {service.shortDescription || service.description}
                  </p>
                </div>
                <button
                  onClick={() => startEdit(service)}
                  className="shrink-0 rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-800"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
