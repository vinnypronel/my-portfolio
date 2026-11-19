import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./desktop-nav-link.module.css";

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-/";
const steps = 11;

export function DesktopNavLink({ href, label, active }: {
  href: string;
  label: string;
  active: boolean;
}) {
  const timer = useRef(0);
  const [scrambled, setScrambled] = useState<string>();

  useEffect(() => () => window.clearInterval(timer.current), []);

  function clearScramble() {
    window.clearInterval(timer.current);
    setScrambled(undefined);
  }

  function startScramble() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer.current);

    const text = label.toUpperCase();
    let step = 0;
    const rewrite = () => {
      if (step === steps) {
        clearScramble();
        return;
      }
      const resolved = Math.floor(text.length * step / steps);
      const remaining = Array.from(text.slice(resolved), (letter) =>
        letter === " " ? letter : glyphs[Math.floor(Math.random() * glyphs.length)]
      ).join("");
      setScrambled(text.slice(0, resolved) + remaining);
      step += 1;
    };

    rewrite();
    timer.current = window.setInterval(rewrite, 25);
  }

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      aria-label={label}
      className={`${styles.link} font-mono text-[13px] tracking-[0.08em] uppercase ${active ? "text-fg" : "text-fg-soft"}`}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") startScramble(); }}
      onPointerLeave={clearScramble}
      onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) startScramble(); }}
      onBlur={clearScramble}
    >
      <span className={styles.label} data-scrambled={scrambled} aria-hidden="true">{label}</span>
    </Link>
  );
}
