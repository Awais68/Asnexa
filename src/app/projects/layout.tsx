/**
 * Pass-through. /projects renders the site chrome itself (see page.tsx), and
 * /projects/[slug] has its own layout.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
