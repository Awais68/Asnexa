/**
 * Pass-through. /blog renders the site chrome itself (see page.tsx); the
 * article pages under /blog/[slug] get <PfShell> from their own layout.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
