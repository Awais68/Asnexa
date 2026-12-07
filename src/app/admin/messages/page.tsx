"use client";

import { useEffect, useState } from "react";
import { Mail, MailOpen, Trash2, RefreshCw } from "lucide-react";
import { fetchMessages, markMessageRead, deleteMessage } from "@/pf/lib/api";
import type { AdminMessage } from "@/pf/lib/admin-types";

export default function AdminMessages() {
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [selected, setSelected] = useState<AdminMessage | null>(null);

  // Promise callbacks rather than async/await so the mount effect below
  // does not count as setting state synchronously. `loading` starts true, so
  // only later reloads need to raise it again.
  function fetchInto(f: string) {
    const read = f === "unread" ? false : f === "read" ? true : undefined;
    return fetchMessages(read)
      .then((data) => {
        setMessages(data.messages || []);
        setUnreadCount(data.unreadCount || 0);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  function load(f: string = filter) {
    setLoading(true);
    return fetchInto(f);
  }

  useEffect(() => {
    fetchInto("all");
  }, []);

  async function handleMarkRead(id: string) {
    try {
      await markMessageRead(id);
      load();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this message?")) return;
    try {
      await deleteMessage(id);
      if (selected?._id === id) setSelected(null);
      load();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Messages</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-amber-400">
              {unreadCount} unread message{unreadCount !== 1 ? "s" : ""}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              load(e.target.value);
            }}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none"
          >
            <option value="all">All</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
          <button
            onClick={() => load()}
            className="rounded-lg border border-zinc-700 p-2 text-zinc-400 hover:bg-zinc-800"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-600 border-t-zinc-300" />
            </div>
          ) : messages.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 py-12 text-center text-sm text-zinc-500">
              No messages found
            </div>
          ) : (
            messages.map((msg) => (
              <button
                key={msg._id}
                onClick={() => setSelected(msg)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  selected?._id === msg._id
                    ? "border-violet-500/50 bg-violet-500/5"
                    : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {!msg.read && (
                      <Mail size={14} className="shrink-0 text-amber-400" />
                    )}
                    <span className="font-medium text-white">{msg.name}</span>
                  </div>
                  <span className="shrink-0 text-xs text-zinc-600">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-400">{msg.subject}</p>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                  {msg.message}
                </p>
              </button>
            ))
          )}
        </div>

        <div>
          {selected ? (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {selected.name}
                  </h3>
                  <p className="text-sm text-zinc-400">{selected.email}</p>
                </div>
                <div className="flex gap-2">
                  {!selected.read && (
                    <button
                      onClick={() => handleMarkRead(selected._id)}
                      className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-blue-400"
                      title="Mark as read"
                    >
                      <MailOpen size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(selected._id)}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-red-400"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="mb-4 text-sm text-zinc-500">
                <span className="font-medium text-zinc-400">Subject: </span>
                {selected.subject}
              </div>

              <div className="mb-4 text-xs text-zinc-600">
                {new Date(selected.createdAt).toLocaleString()}
              </div>

              <div className="whitespace-pre-wrap rounded-lg bg-zinc-950 p-4 text-sm text-zinc-300">
                {selected.message}
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl border border-zinc-800 py-20 text-sm text-zinc-500">
              Select a message to view
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
