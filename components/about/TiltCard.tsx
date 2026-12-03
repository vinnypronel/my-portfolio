"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";

/**
 * A trading card that leans toward the cursor.
 *
 * The rotation is written straight to the element as two CSS custom
 * properties rather than held in React state: pointermove fires far more
 * often than the card needs to re-render, and setting a custom property does
 * not read layout, so it stays off the critical path.
 *
 * Mouse only. A touch pointer has no hover, so on a phone the tilt would fire
 * on tap and stay stuck until the next tap elsewhere.
 */
const MAX_TILT = 9; // degrees at the far edge

export function TiltCard({
  src,
  alt,
  name,
  scale,
  caption = true,
}: {
  src: string;
  alt: string;
  name: string;
  scale: number;
  /** Show the card name under the card. */
  caption?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);

  const track = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = frame.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // -0.5 to 0.5 from the centre of the card on each axis.
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    // Moving right leans the right edge away, so rotateY follows px and
    // rotateX takes the opposite sign of py.
    el.style.setProperty("--tilt-x", `${(-py * 2 * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(px * 2 * MAX_TILT).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = frame.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <figure>
      {/* The perspective lives on the wrapper so the card rotates in depth
          rather than skewing flat. */}
      <div className="[perspective:900px]">
        <div
          ref={frame}
          onPointerMove={track}
          onPointerLeave={reset}
          onPointerCancel={reset}
          className="tilt-card relative aspect-[5/7] overflow-hidden rounded-[5%] bg-ink-900 shadow-sm"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 640px) 139px, (min-width: 360px) 99px, 28vw"
            className="object-cover"
            style={{ transform: `scale(${scale})` }}
          />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs font-medium text-fg-soft sm:text-sm">
          {name}
        </figcaption>
      )}
    </figure>
  );
}
