import {
  siApachekafka,
  siClaude,
  siCloudflare,
  siDeepgram,
  siDjango,
  siDocker,
  siElevenlabs,
  siExpo,
  siFastapi,
  siFigma,
  siFirebase,
  siFlutter,
  siGithubactions,
  siGooglecloud,
  siGooglegemini,
  siGrafana,
  siGraphql,
  siHubspot,
  siHuggingface,
  siKotlin,
  siKubernetes,
  siLangchain,
  siMake,
  siModelcontextprotocol,
  siMongodb,
  siN8n,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPrisma,
  siPython,
  siQdrant,
  siReact,
  siRedis,
  siShopify,
  siSnowflake,
  siStripe,
  siSupabase,
  siSwift,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siVercel,
  siVite,
  siVuedotjs,
  siWebrtc,
  siWordpress,
  siZapier,
} from "simple-icons";

type SimpleIcon = { title: string; hex: string; path: string };
// Explicit imports keep the full catalogue out of client component graphs.
const lookup: Record<string, SimpleIcon | undefined> = {
  siApachekafka,
  siClaude,
  siCloudflare,
  siDeepgram,
  siDjango,
  siDocker,
  siElevenlabs,
  siExpo,
  siFastapi,
  siFigma,
  siFirebase,
  siFlutter,
  siGithubactions,
  siGooglecloud,
  siGooglegemini,
  siGrafana,
  siGraphql,
  siHubspot,
  siHuggingface,
  siKotlin,
  siKubernetes,
  siLangchain,
  siMake,
  siModelcontextprotocol,
  siMongodb,
  siN8n,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPrisma,
  siPython,
  siQdrant,
  siReact,
  siRedis,
  siShopify,
  siSnowflake,
  siStripe,
  siSupabase,
  siSwift,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siVercel,
  siVite,
  siVuedotjs,
  siWebrtc,
  siWordpress,
  siZapier,
};

/** Brands missing from the installed simple-icons export (paths from simple-icons.org). */
const localIcons: Record<string, SimpleIcon> = {
  siTwilio: {
    title: "Twilio",
    hex: "F22F46",
    path: "M12 0C5.381-.008.008 5.352 0 11.971V12c0 6.64 5.359 12 12 12 6.64 0 12-5.36 12-12 0-6.641-5.36-12-12-12zm0 20.801c-4.846.015-8.786-3.904-8.801-8.75V12c-.014-4.846 3.904-8.786 8.75-8.801H12c4.847-.014 8.786 3.904 8.801 8.75V12c.015 4.847-3.904 8.786-8.75 8.801H12zm5.44-11.76c0 1.359-1.12 2.479-2.481 2.479-1.366-.007-2.472-1.113-2.479-2.479 0-1.361 1.12-2.481 2.479-2.481 1.361 0 2.481 1.12 2.481 2.481zm0 5.919c0 1.36-1.12 2.48-2.481 2.48-1.367-.008-2.473-1.114-2.479-2.48 0-1.359 1.12-2.479 2.479-2.479 1.361-.001 2.481 1.12 2.481 2.479zm-5.919 0c0 1.36-1.12 2.48-2.479 2.48-1.368-.007-2.475-1.113-2.481-2.48 0-1.359 1.12-2.479 2.481-2.479 1.358-.001 2.479 1.12 2.479 2.479zm0-5.919c0 1.359-1.12 2.479-2.479 2.479-1.367-.007-2.475-1.112-2.481-2.479 0-1.361 1.12-2.481 2.481-2.481 1.358 0 2.479 1.12 2.479 2.481z",
  },
  siSalesforce: {
    title: "Salesforce",
    hex: "00A1E0",
    path: "M10.006 5.415a4.195 4.195 0 013.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.176 5.22c-.345 0-.69-.044-1.02-.104a3.75 3.75 0 01-3.3 1.95c-.6 0-1.155-.15-1.65-.375A4.314 4.314 0 018.88 20.4a4.302 4.302 0 01-4.05-2.82c-.27.062-.54.076-.825.076-2.204 0-4.005-1.8-4.005-4.05 0-1.5.811-2.805 2.01-3.51-.255-.57-.39-1.2-.39-1.846 0-2.58 2.1-4.65 4.65-4.65 1.53 0 2.85.705 3.72 1.8",
  },
};

/** Brands whose own colour is too dark to read on a dark hover state. */
const darkHex = (hex: string) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
};

/**
 * Server-rendered brand mark from simple-icons (CC0). Falls back to a
 * monogram for brands simple-icons doesn't ship.
 */
export function TechLogo({ name, logo, className = "size-5" }: { name: string; logo?: string; className?: string }) {
  const icon = (logo ? lookup[logo] : undefined) ?? (logo ? localIcons[logo] : undefined);
  if (!icon) {
    return (
      <span
        aria-hidden="true"
        className={`${className} inline-flex shrink-0 items-center justify-center rounded-md bg-text font-mono text-[0.55rem] font-semibold text-bg`}
      >
        {name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
      </span>
    );
  }
  // The strip flattens marks to one ink colour anyway (see LogoStrip), so a
  // too-dark brand hex only matters on the pages that render a mark raw.
  const color = darkHex(icon.hex) ? "currentColor" : `#${icon.hex}`;
  return (
    <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className={`${className} shrink-0`} fill={color}>
      <path d={icon.path} />
    </svg>
  );
}
