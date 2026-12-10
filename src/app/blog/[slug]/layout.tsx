import { PfShell } from "@/pf/components/pf-shell";

/**
 * Article pages keep the portfolio deck they were written against. The /blog
 * index above them now renders its own chrome on the site tokens, so the shell
 * moved down here from blog/layout.tsx.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <PfShell>{children}</PfShell>;
}
