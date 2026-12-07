import type { ComponentProps } from "react";
import {
  siFacebook,
  siFigma,
  siGithub,
  siInstagram,
  siMedium,
  siX,
} from "simple-icons";

/**
 * Brand marks, with a lucide-react-compatible component signature.
 *
 * lucide-react v1 removed every brand glyph (Github, Linkedin, Twitter,
 * Instagram, Facebook, Figma, …) — they are trademarks, not icons. The
 * portfolio code imported them from lucide directly, so this module stands in:
 * same call shape (`<Github className="h-4 w-4" />`), paths from simple-icons,
 * `currentColor` fill so the existing colour classes keep working.
 *
 * Lucide's own icons are stroked on a 24×24 box; these are filled on the same
 * box, which is what the originals did too.
 */
export type BrandIconProps = ComponentProps<"svg">;

/** LinkedIn is absent from simple-icons, so its mark is inlined. */
const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

function brand(path: string, title: string) {
  function BrandIcon({ className, ...rest }: BrandIconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={className}
        {...rest}
      >
        <path d={path} />
      </svg>
    );
  }
  BrandIcon.displayName = title;
  return BrandIcon;
}

export const Github = brand(siGithub.path, "Github");
export const Linkedin = brand(LINKEDIN_PATH, "Linkedin");
/** X, formerly Twitter. The portfolio imports it under the old name. */
export const Twitter = brand(siX.path, "Twitter");
export const Instagram = brand(siInstagram.path, "Instagram");
export const Facebook = brand(siFacebook.path, "Facebook");
export const Figma = brand(siFigma.path, "Figma");
export const Medium = brand(siMedium.path, "Medium");
