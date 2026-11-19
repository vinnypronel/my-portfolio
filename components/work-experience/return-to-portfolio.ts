import { getLenis } from "@/lib/lenis";

let returning = false;

function waitForPortfolio() {
  return new Promise<HTMLElement>((resolve, reject) => {
    const observer = new MutationObserver(check);
    const timeout = window.setTimeout(() => {
      observer.disconnect();
      reject(new Error("The portfolio did not finish mounting."));
    }, 8000);
    function check() {
      const frame = document.querySelector<HTMLElement>("main.stack-root #work-showcase [data-showcase-frame]");
      if (!frame) return;
      observer.disconnect();
      window.clearTimeout(timeout);
      resolve(frame);
    }
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    check();
  });
}

/** Reverse the entrance using the same named media surface on both routes. */
export async function returnToPortfolio(intro: HTMLElement, navigate: () => void) {
  if (returning) return;
  returning = true;
  const lenis = getLenis();
  const resumeScroll = lenis && !lenis.isStopped;
  if (resumeScroll) lenis.stop();
  intro.inert = true;
  document.documentElement.dataset.experienceReturning = "";

  try {
    // Capture the whole menu panel, including its background, and animate
    // it alongside the media instead of waiting for a separate exit tween.
    const transition = document.startViewTransition(async () => {
      const mounted = waitForPortfolio();
      navigate();
      const frame = await mounted;
      const section = frame.closest<HTMLElement>("#work-showcase")!;
      // The stack is mounted now. Do not await an animation frame here:
      // view transitions suspend rendering until this callback resolves.
      const top = section.offsetTop - (parseFloat(getComputedStyle(section).top) || 0);
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo({ top, behavior: "instant" });
      // The destination must already be square when the snapshot is taken.
      section.toggleAttribute("data-docked", true);
    });
    await transition.finished;
  } catch {
    // Navigation remains usable if the browser cancels the visual transition.
    navigate();
  } finally {
    intro.inert = false;
    delete document.documentElement.dataset.experienceReturning;
    if (resumeScroll) lenis.start();
    returning = false;
  }
}
