"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./portrait-frame.module.css";
import { PortraitFlight } from "./PortraitFlight";

const PortraitFluid = dynamic(() => import("@/components/effects/PortraitFluid"), { ssr: false });

export function PortraitDistortion({ alt }: { alt: string }) {
  const [enabled, setEnabled] = useState(false);
  const [imageSrc, setImageSrc] = useState("");
  const surface = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const resetTilt = () => {
    surface.current?.style.setProperty("--portrait-rx", "0deg");
    surface.current?.style.setProperty("--portrait-ry", "0deg");
  };
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
    surface.current?.style.setProperty("--portrait-rx", `${-y * 6}deg`);
    surface.current?.style.setProperty("--portrait-ry", `${x * 6}deg`);
  };

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => { setEnabled(media.matches); if (!media.matches) resetTilt(); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div ref={portrait} data-portrait onPointerMove={tilt} onPointerLeave={resetTilt} onPointerCancel={resetTilt}
      className="relative w-full max-w-[220px] sm:max-w-[280px] lg:max-w-[390px]">
      <div ref={surface} data-portrait-surface className={`${styles.frame} ${styles.surface}`}>
      <Image
        src="/about/headshot.jpg"
        alt={alt}
        width={1086}
        height={1448}
        priority
        sizes="(min-width: 1024px) 390px, (min-width: 640px) 280px, 220px"
        className="block h-auto w-full rounded-[6px]"
        onLoad={(event) => setImageSrc(event.currentTarget.currentSrc)}
      />
      </div>
      {enabled && imageSrc && (
        <PortraitFluid imageSrc={imageSrc} />
      )}
      <PortraitFlight source={portrait} alt={alt} />
    </div>
  );
}
