import Image from "next/image";

/**
 * Wordmark-led lockup: the supplied AsNexa mark (with a slow 3D turn) plus a
 * live HTML wordmark.
 *
 * The mark is a full-colour raster that reads on both light and dark grounds,
 * so it needs no variant. The wordmark is text, which is why `tone: "token"`
 * — the default on every kit page — paints it from `--text` / `--faint` and is
 * therefore correct in both themes with no second asset. `"ink"` and
 * `"light"` are the fixed legacy tones, kept for the phase-one light pages and
 * the plum footer, which are not token-driven yet.
 */
export function Logo({ tone = "token" }: { tone?: "token" | "ink" | "light" }) {
  const wordmark =
    tone === "token" ? "text-text" : tone === "ink" ? "text-ink" : "text-white";
  const sub =
    tone === "token" ? "text-faint" : tone === "ink" ? "text-ink-3" : "text-white/70";
  return (
    <span className="flex items-center gap-2.5">
      <span className="logo-3d logo-float">
        <span className="logo-3d-inner">
          <Image
            src="/brand/asnexa-mark-256.webp"
            alt=""
            width={40}
            height={34}
            preload
            className="h-8 w-auto drop-shadow-[0_6px_10px_rgba(86,50,207,0.4)]"
          />
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[1.15rem] font-extrabold tracking-[0.1em] ${wordmark}`}
        >
          ASNEXA
        </span>
        <span
          className={`mt-0.5 font-mono text-[0.58rem] tracking-[0.32em] ${sub}`}
        >
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
