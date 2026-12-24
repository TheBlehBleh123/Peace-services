// Site-wide motion: one pause switch for every moving thing, and quick one-time entrances.
// Nothing is hidden in the built HTML: the "anim" class is only added once this script runs.
import { useEffect, useSyncExternalStore } from "react";

export const PHONE_MQ = "(max-width:820px)";
const calm = () => window.matchMedia("(prefers-reduced-motion:reduce)").matches;

let paused = false;
let heroPaused = false; // the clip behind a headline always starts by itself (Jack 12/24), even with Reduce Motion on; its pause button still works
let ready = false;
const subs = new Set();
const init = () => { if (!ready && typeof window !== "undefined") { ready = true; paused = calm(); } };
export const isPaused = () => { init(); return paused; };
export const isHeroPaused = () => heroPaused;
export const togglePaused = hero => { init(); paused = heroPaused = !(hero === true ? heroPaused : paused); subs.forEach(f => f()); };
export const onPause = f => { subs.add(f); return () => subs.delete(f); };
export const usePaused = hero => useSyncExternalStore(onPause, hero ? isHeroPaused : isPaused, () => false);

// What moves, and how. Add data-a="rise" by hand for anything else.
const KINDS = {
  wipe: ".pane",
  rise: ".story img,.site section h2,.site section .h,.site section h2+p,.svc header p,.vals>div,.tier,.plans>.btn,.pl,.story p,.rev header .stars,.count p,.split .body,.split figure,.shots figure,.facts>div,.qa>div,.pills a,.close .btn",
  side: ".mv",
  zoom: ".crew",
};

export function useEntrances(key) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || calm()) return;
    const root = document.querySelector(".site");
    if (!root) return;
    for (const k in KINDS) root.querySelectorAll(KINDS[k]).forEach(e => { if (!e.dataset.a) e.dataset.a = k; });
    const all = [...root.querySelectorAll("[data-a]:not([data-in])")];
    // Already on screen when the page opens: leave it alone, so nothing blinks.
    all.forEach(e => { if (e.getBoundingClientRect().top < window.innerHeight) e.dataset.in = "0"; });
    const show = new IntersectionObserver(es => {
      const now = es.filter(e => e.isIntersecting);
      if (now.length) all.forEach(e => { if (!e.dataset.in && e.getBoundingClientRect().bottom < 0) { e.dataset.in = ""; show.unobserve(e); } });
      now.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((e, i) => { show.unobserve(e.target); e.target.style.setProperty("--d", `${Math.min(i, 4) * 70}ms`); e.target.dataset.in = ""; });
    }, { rootMargin: "0px 0px -9% 0px", threshold: 0.08 });
    all.forEach(e => { if (!e.hasAttribute("data-in")) show.observe(e); });
    document.documentElement.classList.add("anim");
    return () => show.disconnect();
  }, [key]);
}
