import type { Metadata } from "next";
import LeadManagement from "@/pf/components/admin/leads/LeadManagement";

export const metadata: Metadata = {
  title: "Lead Management",
  robots: { index: false, follow: false },
};

export default function AdminLeadsPage() {
  return <LeadManagement />;
}
