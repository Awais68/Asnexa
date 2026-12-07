import { PfShell } from "@/pf/components/pf-shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PfShell>{children}</PfShell>;
}
