"use client";

import { Grand_Hotel, Mona_Sans, Source_Sans_3 } from "next/font/google";
import { SocialIcon, type SocialKey } from "@/components/SocialLinks";
import { site } from "@/data/site";

/* Each label is set in the destination's own typeface.
   - Mona Sans is GitHub's, released by them under the OFL.
   - Source Sans 3 is LinkedIn's longtime brand face.
   - PLACEHOLDER: Instagram's logotype font is proprietary and cannot be
     licensed for a site like this. Grand Hotel is the usual free stand-in,
     close in spirit but not the real letterforms. Swap it only if you ever
     license the original.
   preload is off on all three: these only paint on hover, so they have no
   business competing with the hero image for the first screen. */
const monaSans = Mona_Sans({
  subsets: ["latin"],
  weight: "700",
  preload: false,
});
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: "600",
  preload: false,
});
const grandHotel = Grand_Hotel({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

type Brand = {
  key: SocialKey;
  label: string;
  /** The destination's own colour, used for the glyph and the word on hover. */
  color: string;
  font: string;
  /** Script faces sit small for their point size, so each one is tuned. */
  size: string;
};

/**
 * The three profiles a hiring manager actually opens, in the order they tend
 * to matter: the code, the professional record, then the practice.
 */
const BRANDS: Brand[] = [
  {
    key: "github",
    label: "GitHub",
    color: "#1f2328",
    font: monaSans.className,
    size: "text-[1.6rem] tracking-[-0.01em] xl:text-[1.85rem]",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    color: "#0a66c2",
    font: sourceSans.className,
    size: "text-[1.6rem] tracking-[-0.015em] xl:text-[1.85rem]",
  },
  {
    key: "instagram",
    label: "Instagram",
    color: "#833ab4",
    font: grandHotel.className,
    size: "text-[1.9rem] xl:text-[2.2rem]",
  },
];

/**
 * Hero social column. Hovering a mark pulls the destination's name out beside
 * it, set in that site's own face and colour, while the glyph lifts.
 *
 * The word is absolutely positioned so revealing it never moves the column,
 * and it is aria-hidden because the link's own label already announces it.
 * Below xl the gap beside the portrait is narrower than the longest word
 * ("Instagram"), so the label is held back there and the glyph animation
 * carries the hover on its own.
 */
export function HeroSocials() {
  return (
    <>
      {/* The gradient the Instagram mark is actually drawn in. It lives in
          its own zero-size svg because an SVG paint server has to exist in
          the document before `fill: url(#id)` can reference it. */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="ig-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#feda75" />
            <stop offset="25%" stopColor="#fa7e1e" />
            <stop offset="55%" stopColor="#d62976" />
            <stop offset="80%" stopColor="#962fbf" />
            <stop offset="100%" stopColor="#4f5bd5" />
          </linearGradient>
        </defs>
      </svg>
      <ul className="flex items-center gap-8 lg:flex-col lg:items-start lg:gap-11 xl:-translate-x-20">
        {BRANDS.map((brand) => (
          <li key={brand.key} className="relative">
            <a
              href={site.socials[brand.key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.label} (opens in a new tab)`}
              data-brand={brand.key}
              className="social-link -m-2.5 block p-2.5 text-fg-soft"
              style={{ "--brand": brand.color } as React.CSSProperties}
            >
              <SocialIcon
                name={brand.key}
                className="social-glyph size-9 lg:size-12 xl:size-14"
              />
              <span
                aria-hidden
                className={`social-word hidden xl:block ${brand.font} ${brand.size}`}
              >
                {brand.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
