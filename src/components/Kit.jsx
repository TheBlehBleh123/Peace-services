// The shared pieces every page is built from. Styles: src/styles/site.css. Motion: src/lib/motion.js.
// SEO rule: these pieces never add words, links or headings of their own to the built HTML.
// Extra labels ("Tap me", "10 cities") are CSS, and extra buttons only use aria-label.
import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { STATS } from "../data/siteStats.js";
import { PHONE, PHONE_LINK, PLANS, trackPhoneClick } from "../data/siteData";
import { isHeroPaused, isPaused, onPause, togglePaused, usePaused, PHONE_MQ } from "../lib/motion";

const STAR = "M10 1l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L10 15.2 4.4 18.3l1.2-6.3L1 7.6l6.3-.8z";
export const StarRow = () => (
  <svg viewBox="0 0 108 20" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <path key={i} transform={`translate(${i * 22})`} d={STAR} />)}</svg>
);
export const Arrow = ({ className = "ar" }) => <svg className={className} viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>;
const Mark = ({ on }) => <svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d={on ? "M3 11l5 5 9-12" : "M4 4l12 12M16 4L4 16"} /></svg>;

export function PauseButton({ className = "", hero = false }) {
  const paused = usePaused(hero);
  return (
    <button type="button" className={`pz ${className}`} aria-label={paused ? "Play videos" : "Pause videos"} onClick={() => togglePaused(hero)}>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d={paused ? "M4 2l13 8-13 8z" : "M4 2h4v16H4zM12 2h4v16h-4z"} /></svg>
    </button>
  );
}

/**
 * Silent looping clip. Loads only when it's about to be seen; stays a still on data saver or reduced motion.
 * hero: the clip behind a headline, starts by itself even with reduced motion on.
 * standIn: moving picture shown on phones that refuse to start videos (iPhone Low Power Mode), until a tap lets the video play.
 */
export function Clip({ name, phone, poster = name, hero = false, standIn }) {
  const ref = useRef(null);
  const [refused, setRefused] = useState(false);
  const stopped = usePaused(hero);
  useEffect(() => {
    const v = ref.current;
    v.muted = true;
    let seen = false;
    const sync = () => {
      if (!seen || document.readyState !== "complete" || (hero ? isHeroPaused() : isPaused()) || navigator.connection?.saveData) return v.pause();
      if (!v.src) v.src = `/media/${phone && window.matchMedia(PHONE_MQ).matches ? phone : name}.mp4`;
      v.play().then(() => setRefused(false), e => { if (e.name === "NotAllowedError") setRefused(true); });
    };
    const retry = () => { if (v.paused) sync(); }; // a tap, or coming back to the page, lets a refused video start
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "120px" });
    io.observe(v);
    window.addEventListener("load", sync); // the page itself comes first, then the clips
    const wake = ["touchend", "click", "visibilitychange"];
    wake.forEach(t => document.addEventListener(t, retry));
    const off = onPause(sync);
    return () => { io.disconnect(); window.removeEventListener("load", sync); wake.forEach(t => document.removeEventListener(t, retry)); off(); };
  }, [name, phone, hero]);
  return (
    <>
      <video ref={ref} muted loop playsInline preload="none" poster={`/media/${poster}.jpg`} aria-hidden="true" tabIndex={-1} />
      {standIn && refused && !stopped && window.matchMedia(PHONE_MQ).matches && <img className="stand" src={`/media/${standIn}.webp`} alt="" aria-hidden="true" />}
    </>
  );
}

/** Calls without adding a second phone link or more words to the page. Label comes from CSS. */
export const CallButton = ({ className = "btn line", children, label = "Call Now" }) => (
  <button type="button" className={className} aria-label={label} data-label={children ? undefined : label}
    onClick={() => { trackPhoneClick(); window.location.href = PHONE_LINK; }}>{children}</button>
);

export const Badge = () => <div className="stars"><StarRow /><span>{STATS.reviews}+ Five-Star Reviews</span></div>;

/**
 * Top of an inner page. Pass `clip` (a name in /public/media) or `img` ({ src, alt, position, width, height }).
 * crumbs: [["Home","/"],["Window Cleaning","/services/window-cleaning"],["Indio"]]
 */
export function PageHero({ crumbs, eyebrow, title, sub, clip, phoneClip, img, caption, onQuizOpen }) {
  return (
    <header className={`hero inner ${clip && !phoneClip ? "tall" : ""}`}>
      {clip ? <Clip hero name={clip} phone={phoneClip} poster={clip === "hero-wide" ? "hero-video" : clip} /> :
        <img className="bg" src={img.src} alt={img.alt} width={img.width} height={img.height} fetchPriority="high" style={{ objectPosition: img.position }} />}
      <div className="txt">
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map(([name, to], i) => <Fragment key={name}>{i > 0 && <Arrow />}{to ? <Link to={to}>{name}</Link> : <span>{name}</span>}</Fragment>)}
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{sub}</p>
        <div className="acts">
          <button type="button" className="btn main" onClick={onQuizOpen}>Get a Free Quote</button>
          <a className="btn line" href={PHONE_LINK} onClick={trackPhoneClick}>{PHONE}</a>
        </div>
        <Badge />
        {caption && <p className="cap">{caption}</p>}
      </div>
      {clip && <PauseButton hero className="pause" />}
    </header>
  );
}

/** "**bold**" in content strings. */
export const rich = text => text.split("**").map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part);

/** Content strings with blank-line paragraphs, "- " bullets and "1. " steps, laid out as real lists. Words stay exactly as written. */
export function RichText({ text }) {
  const blocks = [];
  text.split("\n").forEach(raw => {
    const line = raw.trim();
    const m = line.match(/^(-|\d+\.)\s+(.*)$/);
    const last = blocks[blocks.length - 1];
    if (!line) return blocks.push({ gap: true });
    if (!m) return blocks.push({ p: line });
    const num = m[1] !== "-";
    let list = last?.list && last.num === num ? last : last?.gap && blocks[blocks.length - 2]?.list && blocks[blocks.length - 2].num === num ? blocks[blocks.length - 2] : null;
    if (!list) { list = { list: [], num }; blocks.push(list); }
    list.list.push([m[1], m[2]]);
  });
  return blocks.filter(b => !b.gap).map((b, i) => b.p ? <p key={i}>{rich(b.p)}</p> : (
    <ul key={i} className={b.num ? "steps" : "dots"}>{b.list.map(([mark, t], j) => <li key={j}><i>{mark}</i>{" "}<span>{rich(t)}</span></li>)}</ul>
  ));
}

/** Heading on one side, text on the other. tone: "cream" | "grey" | "white" | "navy". media: a <figure> or clip beside the text. */
export function Split({ title, as: H = "h2", children, media, flip = false, tone = "cream", id }) {
  return (
    <section id={id} className={`split ${tone} ${media ? "with" : ""} ${flip ? "flip" : ""}`}>
      <div className="side"><H>{title}</H>{media && <div className="body">{children}</div>}</div>
      {media ? media : <div className="body">{children}</div>}
    </section>
  );
}

export const Photo = ({ src, alt, w, h, position, caption, className = "" }) => (
  <figure className={className}>
    <img src={src} alt={alt} width={w} height={h} loading="lazy" style={{ objectPosition: position }} />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

/** A clip shown inside a page, framed like a photo. */
export const ClipFrame = ({ name, className = "" }) => <figure className={`clip ${className}`}><Clip name={name} /></figure>;

/** Three short proof points: [{ value, label }] */
export const Facts = ({ items }) => (
  <section className="facts">{items.map((t, i) => <div key={i}><div className="val">{t.value}</div><div>{t.label}</div></div>)}</section>
);

/** Questions and answers, always fully visible: [{ q, a }] */
export const Faq = ({ title, items, children }) => (
  <section className="faq"><h2>{title}</h2>
    <div className="qa">{items.map((x, i) => <div key={i}><h3>{x.q}</h3><p>{x.a}</p></div>)}</div>
    {children}
  </section>
);

/** Closing band with the quote button. */
export const Closing = ({ title, children, onQuizOpen }) => (
  <section className="close"><h2>{title}</h2><p>{children}</p>
    <button type="button" className="btn main" onClick={onQuizOpen}>Get a Free Quote</button>
  </section>
);

/** Links to the same service in other cities: [{ to, name }]. `as` is the heading tag the page already uses. */
export const Pills = ({ title, as: H = "h3", items, children }) => (
  <section className="pills"><H className="h">{title}</H><div>{items.map(a => <Link key={a.to} to={a.to}>{a.name}</Link>)}</div>{children}</section>
);

/** Photo or clip cards that open a page: [{ to, title, text, clip | img, alt }]. `as` is the heading tag the page already uses. */
export function Wall({ items, as: H = "h3" }) {
  return (
    <div className={`wall n${items.length}`}>
      {items.map(s => (
        <Link key={s.to + s.title} className="pane" to={s.to}>
          {s.img && <img src={s.img} alt={s.alt || ""} loading="lazy" />}
          {s.clip && <Clip name={s.clip} />}
          <div><H className="h3">{s.title}</H><p>{s.text}</p><span className="tap" aria-hidden="true"><b /><Arrow className="" /></span></div>
        </Link>
      ))}
    </div>
  );
}

/** Save BIG with Packages. rainNote: on solar pages, says rain insurance is for window plans only. */
export function Plans({ onQuizOpen, rainNote = false }) {
  return (
    <section className="plans" id="plans">
      <h2>Save BIG with Packages</h2>
      <p>Never worry about keeping up on cleanings again.</p>
      <div className="tiers">
        {PLANS.map(plan => {
          const [first, ...rest] = plan.features;
          const [price, each] = first.t.split(" Each ");
          return (
            <div key={plan.name} className={`tier ${plan.hl ? "hot" : ""}`}>
              {plan.hl && <span className="tag">Most Popular</span>}
              <h3>{plan.name}</h3>
              <p className={`big ${first.on ? "" : "no"}`}>{price}{each && <>{" "}<small>Each {each}</small></>}</p>
              <ul>{rest.map(f => <li key={f.t} className={f.on ? "" : "no"}><Mark on={f.on} /><span>{f.t}{rainNote && f.t.includes("Rain") ? " (window plans only)" : ""}</span></li>)}</ul>
            </div>
          );
        })}
      </div>
      <button type="button" className="btn main" onClick={onQuizOpen}>Get a Quick and Easy Quote</button>
    </section>
  );
}

/** Counts up once, together, when the numbers are fully in view. The built HTML holds the real numbers. */
export function Counters() {
  const ref = useRef(null);
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (typeof IntersectionObserver === "undefined" || isPaused() || !el.offsetParent) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setK(0);
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now() + 150;
      const step = t => { const p = Math.min(1, Math.max(0, (t - t0) / 1800)); setK(1 - (1 - p) ** 3); if (p < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }, { rootMargin: "0px 0px -13% 0px", threshold: 0.7 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="count" ref={ref}>
      <p><b>{Math.round(STATS.families * k)}+</b><span>Families Served</span></p>
      <p><b>{Math.round(STATS.reviews * k)}+</b><span>5-Star Reviews</span></p>
    </div>
  );
}
