"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  FileText,
  Wrench,
  Briefcase,
  Mail,
  Eye,
} from "lucide-react";
import { fetchProjects, fetchBlogPosts, fetchMessages, fetchSkills, fetchExperience } from "@/pf/lib/api";
import type { AdminMessage } from "@/pf/lib/admin-types";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    blogPosts: 0,
    unreadMessages: 0,
    skills: 0,
    experience: 0,
  });
  const [recentMessages, setRecentMessages] = useState<AdminMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [projects, blog, messages, skills, experience] =
          await Promise.all([
            fetchProjects(),
            fetchBlogPosts(true),
            fetchMessages(),
            fetchSkills(),
            fetchExperience(),
          ]);

        setStats({
          projects: projects.projects?.length || 0,
          blogPosts: blog.posts?.length || 0,
          unreadMessages: messages.unreadCount || 0,
          skills: skills.skills?.length || 0,
          experience: experience.experience?.length || 0,
        });
        setRecentMessages(messages.messages?.slice(0, 5) || []);
      } catch (err) {
        console.error("Dashboard load failed:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-600 border-t-zinc-300" />
      </div>
    );
  }

  const cards = [
    {
      label: "Projects",
      value: stats.projects,
      icon: FolderKanban,
      href: "/admin/projects",
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      label: "Blog Posts",
      value: stats.blogPosts,
      icon: FileText,
      href: "/admin/blog",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Unread Messages",
      value: stats.unreadMessages,
      icon: Mail,
      href: "/admin/messages",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "Skills",
      value: stats.skills,
      icon: Wrench,
      href: "/admin/skills",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Experience",
      value: stats.experience,
      icon: Briefcase,
      href: "/admin/experience",
      color: "text-rose-400",
      bg: "bg-rose-500/10",
    },
  ];

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold">Dashboard</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition-colors hover:border-zinc-700"
            >
              <div className={`mb-3 inline-flex rounded-lg ${card.bg} p-2.5`}>
                <Icon size={22} className={card.color} />
              </div>
              <p className="text-2xl font-bold text-white">{card.value}</p>
              <p className="text-sm text-zinc-400">{card.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <h2 className="font-semibold text-white">Recent Messages</h2>
          <Link
            href="/admin/messages"
            className="text-sm text-violet-400 hover:text-violet-300"
          >
            View all
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-zinc-500">
            No messages yet
          </div>
        ) : (
          <div className="divide-y divide-zinc-800">
            {recentMessages.map((msg) => (
              <div
                key={msg._id}
                className="flex items-center justify-between gap-3 px-6 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {!msg.read && (
                    <Eye size={14} className="shrink-0 text-amber-400" />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">
                      {msg.name}
                    </p>
                    <p className="truncate text-xs text-zinc-500">{msg.subject}</p>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-zinc-600">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
