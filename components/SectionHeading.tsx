import Link from "next/link";
import { RevealLines } from "./Reveal";

/** Display heading with an optional eyebrow and "view all" style link. */
export function SectionHeading({
  eyebrow,
  id,
  title,
  lines,
  link,
  border = true,
}: {
  eyebrow?: string;
  /** id for the h2, so a parent section can point aria-labelledby at it */
  id?: string;
  /** single-line title; or pass `lines` for a deliberate multi-line reveal */
  title?: string;
  lines?: string[];
  link?: { label: string; href: string };
  border?: boolean;
}) {
  const content = lines ?? (title ? [title] : []);
  return (
    <div className={`flex flex-wrap items-end justify-between gap-6${border ? " border-t border-line pt-6" : ""}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <RevealLines
          as="h2"
          id={id}
          lines={content}
          className={`display-lg font-semibold text-fg${eyebrow ? " mt-5" : ""}`}
        />
      </div>
      {link && (
        <Link
          href={link.href}
          className="link-sweep mb-2 font-mono text-[13px] tracking-[0.08em] text-fg-soft uppercase transition-colors hover:text-fg"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
