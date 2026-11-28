import Image from "next/image";

/** Wordmark-led lockup: supplied AsNexa mark (with a slow 3D turn) + live HTML wordmark. */
export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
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
          className={`font-sans text-[1.15rem] font-extrabold tracking-[0.1em] ${tone === "ink" ? "text-ink" : "text-white"}`}
        >
          ASNEXA
        </span>
        <span
          className={`mt-0.5 font-mono text-[0.58rem] tracking-[0.32em] ${tone === "ink" ? "text-ink-3" : "text-white/70"}`}
        >
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
