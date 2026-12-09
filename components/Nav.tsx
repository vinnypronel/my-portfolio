"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/data/site";
import { getLenis } from "@/lib/lenis";
import { DesktopNavLink, useNavScramble } from "./DesktopNavLink";
import navLinkStyles from "./desktop-nav-link.module.css";
import { SocialIcon, SocialLinks, type SocialKey } from "./SocialLinks";
import { ShowcaseLink } from "./work-experience/ShowcaseLink";

const navSocials: { key: SocialKey; label: string; color: string }[] = [
  { key: "github", label: "GitHub", color: "#1f2328" },
  { key: "linkedin", label: "LinkedIn", color: "#0a66c2" },
  { key: "instagram", label: "Instagram", color: "#833ab4" },
];

/**
 * Candidate-first order: the work and the resume are what a hiring manager
 * came for. The desktop bar shows everything but Contact, which is the
 * button; the takeover menu shows the full set.
 */
const navLinks = [
  { label: "Work", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Timeline", href: "/timeline" },
  { label: "Hobbies", href: "/hobbies" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isVisible(el: HTMLElement) {
  return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
}

/**
 * Make every element outside `keep` inert, walking down from the body so
 * siblings of the kept subtrees get the attribute and the kept subtrees do
 * not. Returns a function that undoes exactly what it set.
 */
function inertOutside(keep: HTMLElement[]) {
  const touched: HTMLElement[] = [];

  const walk = (parent: Element) => {
    for (const child of Array.from(parent.children)) {
      if (!(child instanceof HTMLElement)) continue;
      if (keep.includes(child)) continue;
      if (keep.some((k) => child.contains(k))) {
        walk(child);
        continue;
      }
      if (child.inert) continue;
      child.inert = true;
      touched.push(child);
    }
  };

  walk(document.body);
  return () => {
    for (const el of touched) el.inert = false;
  };
}

/**
 * Fixed header plus a full-screen takeover menu underneath it.
 *
 *  - header stays visible above the takeover (z 60 over z 58) so the logo and
 *    the morphing X keep their place
 *  - the takeover is always mounted and toggled with opacity / visibility /
 *    pointer-events, links stagger up via nth-child transition delays
 *  - body and html scroll are locked while open (and Lenis is stopped),
 *    restored on close; Escape closes; route changes close
 *  - while open it behaves like a modal: everything outside the header and
 *    the takeover is made inert, and Tab cycles through the takeover plus the
 *    close button, so keyboard focus cannot reach the page behind it
 *  - while closed the whole takeover is inert, so its links are out of the
 *    tab order and out of the accessibility tree
 *  - short viewports compact the type (see .nav-takeover in globals.css)
 */
export function Nav() {
  const pathname = usePathname();
  const { scrambled: scrambledName, hoverHandlers: nameHoverHandlers } = useNavScramble(site.brand);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /**
   * The wordmark must land at the very top of the home page every time.
   *
   * A bare <Link href="/"> does not manage that on its own. Already on "/",
   * Next treats it as a no-op and nothing scrolls. Arriving from another
   * route, Next resets the window but Lenis keeps its own scroll position,
   * so the page can settle back where it was. A stale "#work-showcase" in
   * the URL will also pull the page back down on the next reload.
   */
  /**
   * `animate` is for the case where the visitor is already on the home page
   * and can watch the page travel. Arriving from another route it is off:
   * there is nothing to animate from, and easing a brand new page down from
   * the top just looks like a bug.
   */
  const scrollHome = (animate: boolean) => {
    const lenis = getLenis();
    const distance = window.scrollY;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || reduce || distance < 8) {
      // The native call is what moves the page; telling Lenis as well keeps
      // its internal position in sync, otherwise the next wheel event resumes
      // from wherever it still thinks the page is.
      window.scrollTo({ top: 0, behavior: "instant" });
      lenis?.scrollTo(0, { immediate: true, force: true });
      return;
    }

    if (lenis) {
      // Distance-aware: a short hop stays quick, and the full page does not
      // crawl. `force` because Lenis is stopped while the menu is open.
      lenis.scrollTo(0, {
        duration: Math.min(1.2, Math.max(0.5, distance / 5000)),
        force: true,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Set when the wordmark starts a real navigation, so the snap happens once
  // the new route has actually rendered rather than before it.
  const router = useRouter();
  const topOnArrival = useRef(false);

  // Warm the primary routes during browser idle time so even first-visit clicks
  // swap almost immediately instead of waiting on cold compilation/fetching.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      router.prefetch("/");
      for (const { href } of navLinks) {
        router.prefetch(href);
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, [router]);

  useEffect(() => {
    if (!topOnArrival.current) return;
    topOnArrival.current = false;
    const frame = requestAnimationFrame(() => scrollHome(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Leave modified clicks alone: they open a new tab or window.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    setOpen(false);
    if (pathname === "/") {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      scrollHome(true);
      return;
    }
    topOnArrival.current = true;
  };

  // Scroll lock, Escape, and focus handling while open
  useEffect(() => {
    if (!open) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();

    // Move focus into the menu, and remember where to put it back. Without
    // this a keyboard or screen reader user opens the menu and stays parked
    // on the button behind it.
    const returnTo = document.activeElement as HTMLElement | null;
    const first = menuRef.current?.querySelector<HTMLElement>("a[href]");
    first?.focus();

    // Nothing behind the takeover may be reached by keyboard while it is up.
    // The header stays out of it so the close button keeps working.
    const keep = [headerRef.current, menuRef.current].filter(
      (el): el is HTMLElement => el !== null
    );
    const releaseInert = inertOutside(keep);

    // Tab cycle: the takeover's own focusables plus the close button, which
    // sits in the header rather than inside the overlay.
    const focusables = () => {
      const inMenu = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
      ).filter(isVisible);
      const close = buttonRef.current;
      return close && isVisible(close) ? [...inMenu, close] : inMenu;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      e.preventDefault();
      const current = document.activeElement as HTMLElement | null;
      const at = current ? items.indexOf(current) : -1;
      const next =
        at === -1
          ? e.shiftKey
            ? items.length - 1
            : 0
          : (at + (e.shiftKey ? -1 : 1) + items.length) % items.length;
      items[next].focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      getLenis()?.start();
      releaseInert();
      window.removeEventListener("keydown", onKey);
      // Only pull focus back if it is still inside the menu; a click on a
      // link has already moved it on to the new page.
      if (menuRef.current?.contains(document.activeElement)) {
        (returnTo ?? buttonRef.current)?.focus();
      }
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        data-site-header
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-500 ${
          scrolled && !open ? "bg-void/70 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <svg aria-hidden="true" width="0" height="0" className="absolute">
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

        <nav
          aria-label="Primary"
          className="container-site flex h-14 items-center justify-between sm:h-[68px]"
        >
          <Link
            href="/"
            onClick={goHome}
            {...nameHoverHandlers}
            className={`${navLinkStyles.brandLink} pl-11 font-mono text-sm font-medium tracking-[0.08em] text-fg sm:ml-7 sm:pl-0 lg:ml-3 xl:ml-0`}
            aria-label={`${site.brand}, home`}
          >
            <span
              data-portrait-target
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-0 h-9 w-[27px] -translate-y-1/2 sm:right-[calc(100%+26px)] sm:left-auto sm:h-10 sm:w-[30px]"
            >
              {pathname !== "/" && (
                <span className="relative block h-full w-full rounded-[2px] border border-[#d5cec4] bg-[#fffcf7] p-[1.5px] shadow-[1px_1px_0_#e5dacc,0_2px_6px_rgb(50_39_28/0.16)]">
                  <Image
                    src="/about/headshot.jpg"
                    alt=""
                    fill
                    sizes="32px"
                    className="rounded-[1px] object-cover"
                  />
                </span>
              )}
            </span>
            <span className={navLinkStyles.wordmark}>
              <span className={navLinkStyles.label} data-scrambled={scrambledName} aria-hidden="true">{site.brand}</span>
              <span className="text-accent">.</span>
            </span>
          </Link>

          <div
            data-social-dock
            aria-hidden={pathname === "/" ? "true" : undefined}
            className="flex items-center gap-1.5 md:ml-8 md:mr-auto md:gap-2"
          >
            {navSocials.map(({ key, label, color }) =>
              pathname === "/" ? (
                <span key={key} data-social-target={key} className="block size-6 sm:size-7" />
              ) : (
                <a
                  key={key}
                  href={site.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  data-brand={key}
                  style={{ "--brand": color } as CSSProperties}
                  className="social-link block text-fg-soft"
                >
                  <SocialIcon name={key} className="social-glyph size-6 sm:size-7" />
                </a>
              ),
            )}
          </div>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 md:flex lg:gap-9">
            {navLinks.slice(0, 5).map(({ href, label }) => (
              <DesktopNavLink key={href} href={href} label={label} active={isActive(pathname, href)} />
            ))}
            <ShowcaseLink href="/contact">Get in touch</ShowcaseLink>
          </div>

          {/* Three-bar hamburger that morphs into an X */}
          <button
            ref={buttonRef}
            type="button"
            className="flex size-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="flex w-6 flex-col items-center gap-[6px]">
              <span
                className="nav-bar"
                style={{
                  transform: open ? "translateY(7.5px) rotate(45deg)" : "none",
                  backgroundColor: open ? "var(--color-accent)" : undefined,
                }}
              />
              <span
                className="nav-bar"
                style={{ opacity: open ? 0 : 1, transform: open ? "scaleX(0)" : "scaleX(1)" }}
              />
              <span
                className="nav-bar"
                style={{
                  transform: open ? "translateY(-7.5px) rotate(-45deg)" : "none",
                  backgroundColor: open ? "var(--color-accent)" : undefined,
                }}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Full-screen takeover, always mounted, under the header */}
      <div
        ref={menuRef}
        id="site-menu"
        className={`nav-takeover md:hidden ${open ? "open" : ""}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <nav aria-label="Menu" className="container-site flex flex-1 flex-col justify-end !px-0">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className="nav-takeover-link group flex items-center justify-between py-3"
                  >
                    <span className="flex items-center gap-3">
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full bg-accent"
                        />
                      )}
                      <span
                        className={`display-lg font-semibold transition-colors duration-300 ${
                          active ? "text-accent" : "text-fg group-hover:text-accent"
                        }`}
                      >
                        {link.label}
                      </span>
                    </span>
                    {active && (
                      <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                        Current
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-takeover-footer container-site flex flex-wrap items-end justify-between gap-6 pt-10 !px-0">
          <div>
            <p className="eyebrow">Email</p>
            <a
              href={`mailto:${site.email}`}
              tabIndex={open ? 0 : -1}
              className="footer-link mt-2 text-lg !text-fg"
            >
              {site.email}
            </a>
          </div>
          <div>
            <SocialLinks />
          </div>
        </div>
      </div>
    </>
  );
}
