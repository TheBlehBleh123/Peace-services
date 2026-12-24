// Google reviews in two rows that glide on their own, follow a finger or mouse drag, and loop.
import { useEffect, useRef } from "react";
import { STATS } from "../data/siteStats.js";
import { FALLBACK_REVIEWS } from "../data/siteData";
import { isPaused } from "../lib/motion";
import { PauseButton, StarRow } from "./Kit";

export const GoogleG = ({ size = 18, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const Card = ({ review, copy }) => (
  <figure className={copy ? "dup" : undefined} aria-hidden={copy || undefined}>
    <figcaption><i aria-hidden="true">{review.author_name[0]}</i><span>{review.author_name}</span><GoogleG className="g" size={22} /></figcaption>
    <div className="stars"><StarRow /></div>
    <blockquote>"{review.text}"</blockquote>
  </figure>
);

function Row({ reviews, reverse = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const m = ref.current;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    m.classList.add("moving"); // without this class the row is a plain swipeable list
    const t = m.firstElementChild, dir = reverse ? 1 : -1;
    let x = 0, w = 0, on = false, drag = null, v = 0, last = 0, over = false, id = 0, placed = false;
    const size = () => { const d = t.querySelector(".dup"); w = d.offsetLeft - t.firstElementChild.offsetLeft; if (reverse && !placed && w) { placed = true; x = -w / 2; } };
    size();
    const ro = new ResizeObserver(size); ro.observe(t);
    const run = now => {
      const dt = Math.min(50, now - last); last = now;
      if (!drag) { if (Math.abs(v) > .02) { x += v * dt; v *= Math.pow(.995, dt); } else if (!isPaused() && !over) x += dir * .034 * dt; }
      if (w) x = ((x % w) - w) % w;
      t.style.transform = `translate3d(${x}px,0,0)`;
      id = on ? requestAnimationFrame(run) : 0;
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(run); } });
    io.observe(m);
    m.onpointerenter = e => { if (e.pointerType === "mouse") over = true; };
    m.onpointerleave = () => { over = false; };
    m.onfocus = () => { over = m.matches(":focus-visible"); };
    m.onblur = () => { over = false; };
    m.onkeydown = e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); v = e.key === "ArrowRight" ? -1.6 : 1.6; } };
    m.onpointerdown = e => { if (e.button) return; drag = { x: e.clientX, t: e.timeStamp }; v = 0; m.setPointerCapture(e.pointerId); };
    m.onpointermove = e => { if (!drag) return; const dx = e.clientX - drag.x, dt = Math.max(1, e.timeStamp - drag.t); x += dx; v = Math.max(-2.5, Math.min(2.5, .6 * dx / dt + .4 * v)); drag = { x: e.clientX, t: e.timeStamp }; };
    m.onpointerup = m.onpointercancel = () => { drag = null; };
    return () => { on = false; cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); };
  }, [reverse]);
  return (
    <div className="mv" ref={ref} tabIndex={0} role="group" aria-label="Customer reviews">
      <div>{reviews.map((r, i) => <Card key={i} review={r} />)}{reviews.map((r, i) => <Card key={`c${i}`} review={r} copy />)}</div>
    </div>
  );
}

const Shell = ({ rows, children }) => (
  <section className="rev"><header><div>{children}</div><PauseButton /></header>
    <Row reviews={rows[0]} /><Row reviews={rows[1]} reverse />
  </section>
);

/** Home page version: "Google Reviews". */
export function HomeReviews() {
  const half = Math.ceil(FALLBACK_REVIEWS.length / 2);
  return (
    <Shell rows={[FALLBACK_REVIEWS.slice(0, half), FALLBACK_REVIEWS.slice(half)]}>
      <h2>Google Reviews</h2>
      <div className="stars"><StarRow /><span>5.0 — Rated by {STATS.reviews}+ families</span></div>
      <p>Real reviews from real homeowners across the Coachella Valley</p>
    </Shell>
  );
}

/** Service and city pages. Reviews that mention `topic` lead both rows; each person only appears in one row. */
export function ReviewsSection({ heading = "What Our Customers Say", topic }) {
  // The company name has "solar" and "window" in it, so it's taken out before matching.
  const about = r => Boolean(topic) && r.text.toLowerCase().replace(/peace solar( and window)?( cleaning)?/g, "").includes(topic);
  const all = [...FALLBACK_REVIEWS.filter(about), ...FALLBACK_REVIEWS.filter(r => !about(r))];
  return (
    <Shell rows={[all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)]}>
      <div className="stars"><GoogleG size={26} /><StarRow /><span>{5} · {STATS.reviews}+ Reviews</span></div>
      <h2>{heading}</h2>
    </Shell>
  );
}

export default ReviewsSection;
