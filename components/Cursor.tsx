"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(any-pointer: fine)").matches) return;
    const root = document.documentElement;

    const hide = () => {
      el.hidden = true;
      delete root.dataset.siteCursor;
    };

    const update = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }

      el.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      if (el.hidden) {
        el.hidden = false;
        root.dataset.siteCursor = "active";
      }
      const target = event.target;
      const interactive = target instanceof Element && target.closest("a, button, [role=button], input, textarea, select, label");
      const hovered = interactive ? "true" : "false";
      if (hovered !== el.dataset.hover) el.dataset.hover = hovered;
    };

    window.addEventListener("pointermove", update, { passive: true });
    window.addEventListener("pointerover", update, { passive: true });
    window.addEventListener("blur", hide);
    root.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", update);
      window.removeEventListener("pointerover", update);
      window.removeEventListener("blur", hide);
      root.removeEventListener("pointerleave", hide);
      hide();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      hidden
      className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
    >
      <div className="size-2.5 rounded-full bg-white [[data-hover=true]>&]:size-6 [[data-hover=true]>&]:bg-transparent [[data-hover=true]>&]:ring-1 [[data-hover=true]>&]:ring-white" />
    </div>
  );
}
