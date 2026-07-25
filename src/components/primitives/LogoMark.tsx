import type { CSSProperties } from "react";

/**
 * Always two characters — a lone "S" next to a wall of "CW"/"SD" marks looks
 * like a rendering bug rather than a choice. Multi-word names take one letter
 * per word; single words take an internal capital if there is one
 * ("IsecLisboa" → IL), otherwise the first two letters ("Simbiose" → Si).
 */
function deriveMark(name: string): string {
  const words = name.replace(/[^\p{L}\p{N} ]/gu, "").split(/\s+/).filter(Boolean);
  if (words.length === 0) return "??";
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();

  const word = words[0];
  const inner = word.slice(1).match(/\p{Lu}/u);
  return inner ? (word[0] + inner[0]).toUpperCase() : word.slice(0, 2);
}

/**
 * A consistent monogram tile used wherever a brand logo would go.
 *
 * Real logos are always better — drop an SVG in `public/logos/` and pass `logo`.
 * Until then this renders every organisation in one deliberate system, which
 * looks designed rather than unfinished. Hue is per-brand so the wall of marks
 * still has colour rhythm.
 */
export function LogoMark({
  name,
  mark,
  hue,
  logo,
  size = 52,
  className = "",
}: {
  name: string;
  mark?: string;
  hue: number;
  logo?: string;
  size?: number;
  className?: string;
}) {
  const initials = mark ?? deriveMark(name);

  const style = { "--h": hue, width: size, height: size } as CSSProperties;

  if (logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logo}
        alt={`${name} logo`}
        width={size}
        height={size}
        className={`shrink-0 rounded-xl object-contain ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={style}
      className={`logo-tile shrink-0 ${className}`}
    >
      <span className="logo-tile-arc" />
      <span
        className="logo-tile-text"
        style={{ fontSize: size * (initials.length > 2 ? 0.3 : 0.38) }}
      >
        {initials}
      </span>
    </span>
  );
}
