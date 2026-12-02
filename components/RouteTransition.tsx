"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Phase = "hidden" | "enter" | "exit";

const COVER_MS = 100;
const EXIT_MS = 300;
const FAILSAFE_MS = 4000;

export function RouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("hidden");
  const phaseRef = useRef<Phase>("hidden");
  const lastPath = useRef(pathname);
  const startedAt = useRef(0);
  const arrivalTimer = useRef(0);
  const failsafeTimer = useRef(0);

  function changePhase(next: Phase) {
    phaseRef.current = next;
    setPhase(next);
    if (next === "hidden") delete document.documentElement.dataset.route;
    else document.documentElement.dataset.route = next === "enter" ? "out" : "in";
  }

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = event.target;
      const anchor = (target instanceof Element ? target : target instanceof Text ? target.parentElement : null)?.closest("a");
      if (!anchor || anchor.hasAttribute("data-route-transition-off")) return;
      const href = anchor.getAttribute("href");
      if (!href || /^(?:#|mailto:|tel:|https?:\/\/|\/\/)/i.test(href)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let destination: URL;
      try {
        destination = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;
      if (destination.pathname === "/admin" || destination.pathname.startsWith("/keystatic")) return;

      event.preventDefault();
      if (phaseRef.current === "enter") return;
      window.clearTimeout(arrivalTimer.current);
      window.clearTimeout(failsafeTimer.current);
      startedAt.current = performance.now();
      changePhase("enter");
      const url = destination.pathname + destination.search + destination.hash;
      router.push(url);
      failsafeTimer.current = window.setTimeout(() => {
        if (phaseRef.current === "enter") changePhase("exit");
      }, FAILSAFE_MS);
    }

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(arrivalTimer.current);
      window.clearTimeout(failsafeTimer.current);
    };
  }, [router]);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (phaseRef.current !== "enter") return;
    window.clearTimeout(failsafeTimer.current);
    const remaining = Math.max(0, COVER_MS - (performance.now() - startedAt.current));
    if (remaining) {
      arrivalTimer.current = window.setTimeout(() => {
        if (phaseRef.current === "enter") changePhase("exit");
      }, remaining);
    } else {
      changePhase("exit");
    }
  }, [pathname]);

  useEffect(() => {
    if (phase !== "exit") return;
    const timer = window.setTimeout(() => changePhase("hidden"), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => () => {
    delete document.documentElement.dataset.route;
  }, []);

  return <div aria-hidden="true" className="route-line" data-phase={phase} />;
}
