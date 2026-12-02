"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function isCard(el: Element): el is HTMLElement {
  if (!(el instanceof HTMLElement) || el.hasAttribute("data-stack-skip")) return false;
  const style = getComputedStyle(el);
  if (style.display === "none" || style.position === "fixed" || style.position === "absolute") return false;
  if (el.matches("header, [data-site-header]")) return false;
  return el.offsetHeight > 0;
}

/**
 * Stacked section scroll. The direct children of <main> become cards: each
 * pins once its bottom reaches the bottom of the screen, and the next card
 * slides up over it with rounded top corners and a shadow. A card always
 * scrolls fully into view before it is covered, so nothing is cut off.
 *
 * The CSS lives in globals.css (.stack-root / .stack-card). This script only
 * measures each card into --stack-card-h and assigns rising z-indexes.
 * Opt a page out with <main data-stack="off">; skip one element with
 * data-stack-skip. Pages with fewer than two cards are left alone.
 */
export function StackSections() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector("main");
    if (!root) return;
    let cards: HTMLElement[] = [];
    let observer: ResizeObserver | null = null;
    let pendingFrame = 0;

    const collect = () => {
      if (root.getAttribute("data-stack") === "off") return [];
      const found = Array.from(root.children).filter(isCard);
      // The footer is a sibling of <main>, not a child, but it is the last
      // panel in the stack: it slides over the pinned sections.
      const footer = document.querySelector("footer[data-site-footer]");
      if (found.length && footer && isCard(footer)) found.push(footer);
      return found;
    };

    const measure = (targets: HTMLElement[]) => {
      for (const card of targets) {
        const height = `${Math.ceil(card.offsetHeight)}px`;
        if (card.style.getPropertyValue("--stack-card-h") !== height) {
          card.style.setProperty("--stack-card-h", height);
        }
      }
    };
    const stop = () => {
      observer?.disconnect();
      observer = null;
      for (const card of cards) {
        card.classList.remove("stack-card", "stack-card-first", "stack-card-last");
        card.style.removeProperty("--stack-card-h");
        card.style.removeProperty("z-index");
      }
      cards = [];
      root.classList.remove("stack-root");
    };
    const start = () => {
      stop();
      if (root.getAttribute("data-stack") === "off") return;
      cards = collect();
      if (cards.length < 2) {
        cards = [];
        return;
      }
      root.classList.add("stack-root");
      cards.forEach((card, index) => {
        card.classList.add("stack-card");
        if (index === 0) card.classList.add("stack-card-first");
        if (index === cards.length - 1) card.classList.add("stack-card-last");
        card.style.zIndex = String(index + 1);
      });
      measure(cards);
      observer = new ResizeObserver((entries) =>
        measure(entries.map((entry) => entry.target as HTMLElement))
      );
      cards.forEach((card) => observer?.observe(card));
    };

    const needsSync = () => {
      const nextCards = collect();
      if (nextCards.length < 2) return cards.length > 0 || root.classList.contains("stack-root");
      return !root.classList.contains("stack-root") || nextCards.length !== cards.length ||
        nextCards.some((card, index) => card !== cards[index] ||
          !card.classList.contains("stack-card") ||
          card.classList.contains("stack-card-first") !== (index === 0) ||
          card.classList.contains("stack-card-last") !== (index === nextCards.length - 1) ||
          card.style.zIndex !== String(index + 1) ||
          card.style.getPropertyValue("--stack-card-h") !== `${Math.ceil(card.offsetHeight)}px`);
    };

    start();
    // React refreshes can replace a section's class/style without replacing
    // its DOM node. Restore its layer before it scrolls behind an older card.
    // Ignore descendant animations and our own already-synchronized writes.
    const sections = new MutationObserver((records) => {
      const touchesStack = records.some(({ target }) =>
        target === root || target.parentNode === root ||
        (target instanceof Element && target.matches("footer[data-site-footer]")));
      if (!touchesStack || !needsSync() || pendingFrame) return;
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = 0;
        if (needsSync()) start();
      });
    });
    sections.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "data-stack", "data-stack-skip"],
    });
    return () => {
      sections.disconnect();
      cancelAnimationFrame(pendingFrame);
      stop();
    };
  }, [pathname]);

  return null;
}
