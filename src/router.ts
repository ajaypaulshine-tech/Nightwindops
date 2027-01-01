import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

const here = () => window.location.pathname.replace(/(\/index\.html|\/)$/, "") || "/";
const jumpTo = (top: number) => window.scrollTo({ top, behavior: "instant" });

/** Swaps the page under a dissolve (see "Page transition" in index.css), or at once where that isn't wanted. */
function swap(update: () => void) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) return update();
  const root = document.documentElement;
  // On a phone the open menu covers the old page, so the menu itself dissolves into the new one.
  const menu = document.getElementById("mobile-nav");
  if (menu?.offsetParent) root.dataset.fromMenu = "";
  else delete root.dataset.fromMenu;
  const transition = document.startViewTransition(() => {
    root.dataset.turning = "";
    update();
  });
  transition.ready.catch(() => {}); // a second click simply skips to the newest page
  transition.finished.finally(() => delete root.dataset.turning);
}

/**
 * Links between our own pages change the page in place instead of reloading it. Every address still has its own
 * HTML file, so opening or refreshing one directly works as before. Returns the current path and a key for the visit.
 */
export function useRoute() {
  const [route, setRoute] = useState(() => ({ path: here(), visit: 0 }));

  useEffect(() => {
    history.scrollRestoration = "manual";
    let shown = window.location.pathname + window.location.search;
    let timer = 0;

    const show = (top: number, hash = "") => {
      clearTimeout(timer);
      shown = window.location.pathname + window.location.search;
      swap(() => {
        flushSync(() => setRoute((r) => ({ path: here(), visit: r.visit + 1 })));
        const target = hash && document.getElementById(hash.slice(1));
        if (target) target.scrollIntoView({ behavior: "instant" });
        else jumpTo(top);
        document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
      });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (!link || link.target || link.origin !== window.location.origin) return;
      if (link.pathname + link.search === shown) {
        if (link.hash) return; // the browser scrolls within the page
        e.preventDefault();
        window.scrollTo({ top: 0 });
        return;
      }
      e.preventDefault();
      history.replaceState({ top: window.scrollY }, "");
      history.pushState({ top: 0 }, "", link.href);
      show(0, link.hash);
    };

    const onPop = (e: PopStateEvent) => {
      if (window.location.pathname + window.location.search !== shown) show(e.state?.top ?? 0);
      else if (e.state) jumpTo(e.state.top);
    };

    // Remember how far down each page was, for the back button.
    const onScroll = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => history.replaceState({ top: window.scrollY }, ""), 150);
    };

    if (history.state?.top) jumpTo(history.state.top); // after a refresh
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return route;
}
