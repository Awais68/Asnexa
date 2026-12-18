import { GlassNav, SiteFooter, SvgDefs } from "@/components/kit";
import { MotionProvider } from "@/pf/components/motion-provider";
import { OutboundLinkTracker } from "@/pf/components/outbound-link-tracker";
import { SmoothAnchors } from "@/pf/components/smooth-anchors";

/**
 * Chrome for every page ported from the portfolio.
 *
 * Nav and footer are the site-wide ones (<GlassNav> / <SiteFooter>), the same
 * pair the Asnexa home page renders, so the chrome is identical on every
 * route. They sit OUTSIDE the `data-pf` wrapper on purpose: pf.css redeclares
 * every design token on `[data-pf]`, and the chrome must read the Asnexa
 * tokens from `.theme-root`, not the portfolio deck.
 *
 * <GlassNav> is `sticky top-0` and normally occupies layout space (that is how
 * the home page uses it). The ported pages were built against a *fixed* nav
 * and already reserve its height with their own `pt-28`/`pt-32`/`pt-36`, so
 * here it is pinned in a fixed wrapper instead. That keeps every ported page's
 * hero spacing exactly as authored while the bar itself looks and behaves the
 * same as on the home page.
 *
 * The floating widgets (assistant, WhatsApp) are not mounted here: the root
 * layout renders them once for every route via <SiteWidgets>.
 *
 * The `data-pf` attribute is what scopes the portfolio design system: every
 * token in pf.css is declared on `[data-pf]`, so the violet-on-near-black deck
 * applies to the page body and nowhere else.
 */
export function PfShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-root flex min-h-dvh flex-col">
      <SvgDefs />
      <div className="fixed inset-x-0 top-0 z-50">
        <GlassNav />
      </div>
      <div data-pf className="flex flex-1 flex-col font-sans">
        <OutboundLinkTracker />
        <SmoothAnchors />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
        </MotionProvider>
      </div>
      <SiteFooter />
    </div>
  );
}
