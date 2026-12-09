"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  MessageSquare,
  Wrench,
  Briefcase,
  LogOut,
  Menu,
  X,
  PenTool,
  Users,
  PanelLeftOpen,
  PanelLeftClose,
} from "lucide-react";
import { logoutAdmin } from "@/pf/lib/api";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Lead Management", href: "/admin/leads", icon: Users },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Blog Posts", href: "/admin/blog", icon: FileText },
  { label: "Messages", href: "/admin/messages", icon: MessageSquare },
  { label: "Skills", href: "/admin/skills", icon: Wrench },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Services", href: "/admin/services", icon: PenTool },
];

export function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // Mobile drawer.
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Desktop rail: icons only until expanded.
  const [expanded, setExpanded] = useState(false);

  // Access is enforced server-side by src/proxy.ts; nothing to check here.
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed left-4 top-4 z-50 rounded-lg bg-zinc-900 p-2 text-zinc-400 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 max-w-[85vw] transform flex-col border-r border-zinc-800 bg-zinc-900/95 backdrop-blur-xl transition-[transform,width] duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          expanded ? "lg:w-64" : "lg:w-16"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div
          className={`flex h-16 shrink-0 items-center justify-between gap-2 border-b border-zinc-800 px-4 ${
            expanded ? "" : "lg:justify-center lg:px-0"
          }`}
        >
          <Link href="/admin" className="flex min-w-0 items-center gap-2" aria-label="Admin dashboard">
            <Image
              src="/finalLogo.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span className={`truncate font-semibold ${expanded ? "" : "lg:hidden"}`}>
              Admin Panel
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                title={expanded ? undefined : item.label}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  expanded ? "" : "lg:justify-center lg:px-0"
                } ${
                  active
                    ? "bg-violet-500/10 text-violet-400"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
              >
                <Icon size={18} className="shrink-0" />
                <span className={`truncate ${expanded ? "" : "lg:sr-only"}`}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 space-y-1 border-t border-zinc-800 p-3">
          <button
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            title={expanded ? undefined : "Expand sidebar"}
            className={`hidden w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200 lg:flex ${
              expanded ? "" : "lg:justify-center lg:px-0"
            }`}
          >
            {expanded ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
            <span className={expanded ? "" : "sr-only"}>
              {expanded ? "Collapse sidebar" : "Expand sidebar"}
            </span>
          </button>
          <button
            onClick={logoutAdmin}
            title={expanded ? undefined : "Logout"}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-500/10 ${
              expanded ? "" : "lg:justify-center lg:px-0"
            }`}
          >
            <LogOut size={18} className="shrink-0" />
            <span className={expanded ? "" : "lg:sr-only"}>Logout</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="min-w-0 flex-1 overflow-auto p-4 pt-16 lg:p-8 lg:pt-8">{children}</main>
    </div>
  );
}
