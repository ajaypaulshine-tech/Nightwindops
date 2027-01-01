import { useLayoutEffect } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** How each kind of element arrives. `data-rise="pop"` picks one; everything else rises. */
const KINDS: Record<string, { from: Keyframe; ms: number }> = {
  rise: { from: { opacity: 0, transform: "translateY(28px)" }, ms: 900 },
  title: { from: { opacity: 0, transform: "translateY(36px) scale(0.97)", filter: "blur(10px)" }, ms: 1100 },
  zoom: { from: { opacity: 0, transform: "translateY(60px) scale(0.93)" }, ms: 1200 },
  pop: { from: { opacity: 0, transform: "scale(0.7)" }, ms: 600 },
};

const AUTO = "h1, h2:not(.sr-only), h3, p, li, figure, label, dl > div";

/**
 * Brings every element of the page in once, as it scrolls into view. Elements that appear together follow
 * one another. Headings, text, lists, figures and form fields are picked up automatically; add `data-rise`
 * for anything else, `data-delay` (ms) to hold one back, and `data-still` to leave something alone.
 */
export function usePageMotion(visit: number) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const all = [...document.querySelectorAll<HTMLElement>(`main :is(${AUTO}, [data-rise])`)];
    const chosen = new Set(all);
    const insideAnother = (el: HTMLElement) => {
      for (let up = el.parentElement; up; up = up.parentElement) if (chosen.has(up)) return true;
      return false;
    };
    const targets = all.filter((el) => el.dataset.rise || (!el.closest("[data-still]") && !insideAnother(el)));
    targets.forEach((el) => el.setAttribute("data-wait", ""));

    // After a page change, let the old page dissolve completely before the new words arrive.
    const turning = () => "turning" in document.documentElement.dataset;
    // Blurring large text stutters on phones, so titles there simply rise.
    const small = window.matchMedia("(max-width: 1023px)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        const wait = turning() ? 450 : 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const passed = boundingClientRect.bottom < 0;
          if (!isIntersecting && !passed) continue;
          const el = target as HTMLElement;
          observer.unobserve(el);
          el.removeAttribute("data-wait");
          if (passed) continue;
          const kind = KINDS[el.dataset.rise || (/^H[12]$/.test(el.tagName) && !small ? "title" : "rise")] ?? KINDS.rise;
          const delay = wait + (el.dataset.delay ? Number(el.dataset.delay) : Math.min(order++ * 80, 560));
          el.animate([kind.from, { opacity: 1, transform: "none", filter: "none" }], {
            duration: kind.ms,
            delay,
            easing: el.dataset.rise === "pop" ? "cubic-bezier(0.34, 1.56, 0.64, 1)" : EASE,
            fill: "backwards",
          });
        }
      },
      { rootMargin: "0px 0px -7% 0px" },
    );
    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => el.removeAttribute("data-wait"));
    };
  }, [visit]);
}
