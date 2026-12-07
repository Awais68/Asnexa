import type { Metadata } from "next";
import { AdminShell } from "./admin-shell";

// Server wrapper so the admin area can opt out of indexing; the shell itself
// is a client component and can't export metadata.
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // data-pf scopes the portfolio design system (see pf.css) to the admin area.
  return (
    <div data-pf className="min-h-dvh font-sans">
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
