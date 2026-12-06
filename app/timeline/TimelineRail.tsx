"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function TimelineRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const markers = Array.from(root.querySelectorAll<HTMLElement>("[data-marker]"));
    let frame = 0;
    let offsets: number[] = [];
    function paint() {
      frame = 0;
      const at = innerHeight * .48 - root.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1,
        (at - offsets[0]) / (offsets[offsets.length - 1] - offsets[0])));
      root.style.setProperty("--progress", String(progress));
      markers.forEach((marker, i) => marker.toggleAttribute("data-reached", at >= offsets[i]));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      const box = root.getBoundingClientRect();
      const first = markers[0].getBoundingClientRect();
      offsets = markers.map(marker => {
        const rect = marker.getBoundingClientRect();
        return rect.top + rect.height / 2 - box.top;
      });
      root.style.setProperty("--x", first.left + first.width / 2 - box.left + "px");
      root.style.setProperty("--start", offsets[0] + "px");
      root.style.setProperty("--length", offsets[offsets.length - 1] - offsets[0] + "px");
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="pointer-events-none absolute z-0 w-[3px] -translate-x-1/2 bg-[#d8d8d4]"
        style={{left: "var(--x)", top: "var(--start)", height: "var(--length)"}}>
        <div className="h-full origin-top bg-[#13294b]" style={{transform: "scaleY(var(--progress, 0))"}} />
      </div>
      {children}
    </div>
  );
}
