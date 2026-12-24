// Menu, footer and the phone quote bar, shared by every page except the giveaway.
// What only opens on a tap (phone menu, quote bar) is not in the built HTML, so it adds no words or links for search engines.
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PHONE_LINK, AREAS, SERVICES, ADDRESS, trackPhoneClick } from "../data/siteData";
import { CITY_PAGES } from "../data/cityPages";
import { CallButton } from "./Kit";

const HOME_LINKS = [["#services", "Services"], ["#plans", "Plans"], ["#story", "Our Story"]];

function Drop({ label, items }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="drop" data-open={open || undefined} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => { if (e.key === "Escape") { setOpen(false); e.currentTarget.firstElementChild.focus(); } }}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{label}</button>
      <div className="list">{items.map(([to, name]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{name}</Link>)}</div>
    </div>
  );
}

const serviceLinks = SERVICES.map(s => [`/services/${s.slug}`, s.title]);
const areaLinks = AREAS.map(a => [`/areas/${a.slug}`, a.name]);

export function SiteNavbar({ onQuizOpen }) {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [dock, setDock] = useState(null); // null until the script runs
  const btn = useRef(null);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const h = () => setSolid(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  // The quote bar shows once the page's own buttons have scrolled away.
  useEffect(() => {
    const acts = document.querySelector(".site .hero .acts");
    if (!acts || typeof IntersectionObserver === "undefined") { setDock(true); return; }
    const io = new IntersectionObserver(([e]) => setDock(!e.isIntersecting));
    io.observe(acts);
    return () => io.disconnect();
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = e => { if (e.key === "Escape") { setOpen(false); btn.current.focus(); } };
    const wide = window.matchMedia("(min-width:821px)");
    const close = () => setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    wide.addEventListener("change", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); wide.removeEventListener("change", close); };
  }, [open]);

  const shut = () => setOpen(false);
  const logo = <img src="/images/site/logo-white.png" width="620" height="192" alt="Peace Solar & Window Cleaning" />;
  return (
    <>
      <nav className={`nav ${solid || open ? "solid" : ""}`} aria-label="Main">
        {home ? <a className="logo" href="#">{logo}</a> : <Link className="logo" to="/">{logo}</Link>}
        <div>
          {home ? HOME_LINKS.map(([h, l]) => <a key={h} href={h}>{l}</a>) : <><Drop label="Services" items={serviceLinks} /><Drop label="Areas" items={areaLinks} /></>}
          <a className="btn line" href={PHONE_LINK} onClick={trackPhoneClick}>Call Now</a>
          <button ref={btn} type="button" className="menu" aria-label="Menu" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </nav>
      {open && (
        <div className={`sheet ${home ? "" : "small"}`} id="sheet">
          {home ? <>{HOME_LINKS.slice(0, 2).map(([h, l]) => <a key={h} href={h} onClick={shut}>{l}</a>)}<a href="#areas" onClick={shut}>Areas We Serve</a><a href="#story" onClick={shut}>Our Story</a></> : <>
            <span>Services</span>{serviceLinks.map(([to, l]) => <Link key={to} to={to} onClick={shut}>{l}</Link>)}
            <span>Areas We Serve</span><div>{areaLinks.map(([to, l]) => <Link key={to} to={to} onClick={shut}>{l}</Link>)}</div></>}
          <a href={PHONE_LINK} onClick={() => { trackPhoneClick(); shut(); }}>Call Now</a>
        </div>
      )}
      {dock !== null && (
        <div className={`dock ${dock && !open ? "on" : ""}`}>
          <button type="button" className="btn main" onClick={onQuizOpen}>{home ? "Get a Quick and Easy Quote" : "Get a Free Quote"}</button>
          <CallButton className="btn call"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2l4 5-2.5 3a14 14 0 0 0 6.500 6.500l3-2.500 5 4-2 4C10 22 2 14 2 4z" /></svg></CallButton>
        </div>
      )}
    </>
  );
}

const CITY_ROWS = [["window-cleaning", "Window Cleaning"], ["bird-proofing", "Bird Proofing"], ["holiday-lighting", "Christmas Lights"]];

/**
 * Home page: one card per service, with that service's city pages inside.
 * These are the links that used to sit in the home page footer, so the page keeps exactly the same links and words.
 */
export function ServiceAreas() {
  const box = useRef(null);
  useEffect(() => { // cities fold away on phones, stay open on computers
    const mq = window.matchMedia("(max-width:820px)");
    const fold = () => box.current.querySelectorAll("details").forEach(d => { d.open = !mq.matches; });
    fold();
    mq.addEventListener("change", fold);
    return () => mq.removeEventListener("change", fold);
  }, []);
  const cards = [["window-cleaning", "Window Cleaning", "window"], ["solar-panel-cleaning", "Solar Panel Cleaning", "solar"], ["bird-proofing", "Bird Proofing", "bird"], ["holiday-lighting", "Holiday Lighting", "lights"]];
  return (
    <section className="where" id="areas" ref={box}>
      <h4 className="kick">Services</h4>
      <h4 className="h">Areas We Serve</h4>
      <div className="pls">
        {cards.map(([slug, title, img]) => {
          const { base, cities } = CITY_PAGES[slug];
          const label = CITY_ROWS.find(r => r[0] === slug)?.[1];
          return (
            <div className="pl" key={slug}>
              <Link className="top" to={`/services/${slug}`}><img src={`/media/${img}.jpg`} alt="" loading="lazy" /><span className="h3">{title}</span><svg className="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg></Link>
              <details open>
                <summary data-n={`${cities.length} cities`}>{label && <strong className="vh">{label}:</strong>}</summary>
                <ul>{cities.map((c, i) => <li key={c.slug}>{label && i > 0 && <span className="dot" aria-hidden="true"> · </span>}<Link to={`${base}/${c.slug}`}>{c.name}</Link></li>)}</ul>
              </details>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function SiteFooter() {
  const home = useLocation().pathname === "/";
  const col = (title, links) => <div><h4>{title}</h4>{links}</div>;
  return (
    <footer className={`foot ${home ? "home" : ""}`}>
      <div className="cols">
        {!home && col("Services", serviceLinks.map(([to, l]) => <Link key={to} to={to}>{l}</Link>))}
        {!home && <div className="wide"><h4>Areas We Serve</h4><div>{areaLinks.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div></div>}
        {col("Company", <>
          {!home && <Link to="/">Home</Link>}
          <a href={home ? "#story" : "/#story"}>About Us</a>
          <a href={home ? "#plans" : "/#plans"}>Pricing</a>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </>)}
        {col("Contact", <>
          <a href={PHONE_LINK} onClick={trackPhoneClick}>(760) 299-5187</a>
          <p>{ADDRESS.street}<br />{ADDRESS.city}</p>
          <p>Serving the entire Coachella Valley, CA</p>
        </>)}
      </div>
      {!home && (
        <div className="cities">
          {CITY_ROWS.map(([service, label]) => (
            <p key={service}><strong>{label}:</strong>{" "}
              {CITY_PAGES[service].cities.map((c, i) => <span key={c.slug}>{i > 0 && <span className="dot" aria-hidden="true"> · </span>}<Link to={`${CITY_PAGES[service].base}/${c.slug}`}>{c.name}</Link></span>)}
            </p>
          ))}
        </div>
      )}
      <div className="end">
        {home ? <a href="#"><img src="/images/site/logo-white.png" width="620" height="192" alt="Peace Logo" loading="lazy" /></a>
          : <Link to="/"><img src="/images/site/logo-white.png" width="620" height="192" alt="Peace Logo" loading="lazy" /></Link>}
        <small>© 2026 Peace Solar & Window Cleaning. Coachella Valley, CA.</small>
        <div>{[["Instagram", "https://www.instagram.com/peaceservices/"], ["Facebook", "https://www.facebook.com/p/Peace-Solar-Window-Cleaning-61577626017665/"]].map(([l, u]) => <a key={l} href={u} target="_blank" rel="noopener noreferrer">{l}</a>)}</div>
      </div>
    </footer>
  );
}
