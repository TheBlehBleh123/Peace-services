// /bird-proofing/<city>: solar panel bird proofing for one city. Same look and pieces as the window city pages.
// Some bird cities (Thousand Palms) aren't in AREAS, so links to that city's solar or window page only show when it exists.
// The bird ad pixel is NOT loaded here on purpose (it would change the bird ad numbers).
import { STATS } from "../data/siteStats.js";
import { useParams, Link } from "react-router-dom";
import { AREAS, C, fontSerif, fontSans, fontDisplay, PHONE, PHONE_LINK, DOMAIN, BUSINESS_NAME, BIRD_GUARANTEE, trackPhoneClick } from "../data/siteData";
import { BIRD_CITIES, BIRD_STEPS, BIRD_SHARED_FAQ } from "../data/birdCities";
import { WINDOW_CITIES } from "../data/windowCities";
import SEOHead from "../components/SEOHead";
import { ReviewsSection, GoogleG } from "../components/ReviewMarquee";
import { Reveal, RevealStyles } from "../components/Reveal";
import { Phone, ArrowRight, ChevronRight, MapPin, Star } from "lucide-react";

// "**bold**" in content strings, same as the service pages
const rich = text => text.split("**").map((part, j) =>
  j % 2 === 1 ? <strong key={j} style={{ color: C.navy, fontWeight: 600 }}>{part}</strong> : part);

const h2Style = { fontFamily: fontSerif, fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 400, marginBottom: 20, letterSpacing: "-.01em" };
const bodyStyle = { fontSize: 16, fontWeight: 500, color: `${C.navy}bb`, lineHeight: 1.9, whiteSpace: "pre-line" };
const linkStyle = { color: C.navy, fontWeight: 600 };

function Photo({ photo, ratio = "3 / 2" }) {
  return (
    <figure style={{ margin: "32px 0 0" }}>
      <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy"
        style={{ width: "100%", maxWidth: photo.h > photo.w ? 520 : "none", aspectRatio: ratio, height: "auto", margin: "0 auto", objectFit: "cover", objectPosition: photo.position || "center", borderRadius: 24, display: "block" }} />
      <figcaption style={{ fontSize: 14, fontWeight: 500, color: `${C.navy}99`, marginTop: 12, textAlign: "center" }}>{photo.caption}</figcaption>
    </figure>
  );
}

export default function BirdCityPage({ onQuizOpen }) {
  const { slug } = useParams();
  const city = Object.hasOwn(BIRD_CITIES, slug) ? BIRD_CITIES[slug] : null;
  if (!city) return <NotFound />;

  const path = `/bird-proofing/${slug}`;
  const faq = [...city.faq, ...BIRD_SHARED_FAQ(city.name)];
  const [heroPhoto, problemPhoto, installPhoto] = city.photos;
  const otherCities = Object.entries(BIRD_CITIES).filter(([s]) => s !== slug);
  const hasSolarPage = AREAS.some(a => a.slug === slug);
  const hasWindowPage = hasSolarPage && Boolean(WINDOW_CITIES[slug]);
  const tiles = [
    { value: "Up to 5 years", label: "Bird proofing guarantee" },
    { value: `${STATS.reviews}+`, label: "Five-star Google reviews" },
    { value: "No drilling", label: "The mesh clips onto your panels" },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": `Solar Panel Bird Proofing in ${city.name}, CA`,
        "serviceType": "Solar panel bird proofing",
        "description": city.metaDescription,
        "url": `${DOMAIN}${path}`,
        "provider": { "@type": "HomeAndConstructionBusiness", "@id": `${DOMAIN}/#business`, "name": BUSINESS_NAME, "telephone": "+1-760-299-5187" },
        "areaServed": { "@type": "City", "name": city.name, "containedInPlace": { "@type": "State", "name": "California" } },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
          { "@type": "ListItem", "position": 2, "name": "Bird Proofing", "item": `${DOMAIN}/services/bird-proofing` },
          { "@type": "ListItem", "position": 3, "name": city.name, "item": `${DOMAIN}${path}` },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": faq.map(item => ({ "@type": "Question", "name": item.q, "acceptedAnswer": { "@type": "Answer", "text": item.a } })),
      },
    ],
  };

  return (
    <div style={{ minHeight: "100vh", background: C.cream, color: C.navy, fontFamily: fontSans }}>
      <SEOHead title={`Bird Proofing & Pigeon Control ${city.name}, CA | Peace`} description={city.metaDescription} path={path} schema={schema} />
      <RevealStyles />

      {/* Breadcrumb */}
      <nav style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px 0", fontSize: 13, fontFamily: fontDisplay }}>
        <Link to="/" style={{ color: C.sage, textDecoration: "none" }}>Home</Link>
        <ChevronRight size={12} style={{ margin: "0 8px", opacity: 0.4 }} />
        <Link to="/services/bird-proofing" style={{ color: C.sage, textDecoration: "none" }}>Bird Proofing</Link>
        <ChevronRight size={12} style={{ margin: "0 8px", opacity: 0.4 }} />
        <span>{city.name}</span>
      </nav>

      {/* Hero */}
      <header style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 60px" }}>
        <div className="hero-anim" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <MapPin size={20} color={C.sage} />
          <span style={{ fontFamily: fontDisplay, fontSize: 13, fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase", color: C.sage }}>
            {city.name}, California
          </span>
        </div>
        <h1 className="hero-anim" style={{ fontFamily: fontSerif, fontSize: "clamp(32px,5vw,56px)", fontWeight: 400, letterSpacing: "-.02em", marginBottom: 20, lineHeight: 1.1 }}>
          Solar Panel Bird Proofing in {city.name}
        </h1>
        <p className="hero-anim-d1" style={{ fontSize: 18, fontWeight: 500, color: `${C.navy}aa`, lineHeight: 1.8, maxWidth: 720, marginBottom: 32 }}>
          {city.heroSubtext}
        </p>
        <div className="hero-anim-d2" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button onClick={onQuizOpen} style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: C.sage, color: C.navy, padding: "16px 36px", borderRadius: 999,
            fontFamily: fontDisplay, fontSize: 14, fontWeight: 700, letterSpacing: ".1em",
            textTransform: "uppercase", border: "none", cursor: "pointer",
            boxShadow: `0 12px 32px ${C.sage}44`, transition: "all .3s",
          }}>
            Get a Free Quote <ArrowRight size={18} />
          </button>
          <a href={PHONE_LINK} onClick={trackPhoneClick} style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: C.navy, color: C.cream, padding: "16px 28px", borderRadius: 999,
            fontFamily: fontDisplay, fontSize: 14, fontWeight: 700, letterSpacing: ".1em",
            textTransform: "uppercase", textDecoration: "none", transition: "all .3s",
          }}>
            <Phone size={14} /> {PHONE}
          </a>
        </div>
        {/* Trust Badge */}
        <div className="hero-anim-d3" style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 20, background: C.cream, border: `1px solid ${C.navy}15`, borderRadius: 999, padding: "8px 18px", width: "fit-content" }}>
          <GoogleG size={16} />
          <div style={{ display: "flex", gap: 2 }}>{[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#FBBC05" color="#FBBC05" />)}</div>
          <span style={{ fontFamily: fontDisplay, fontSize: 12, fontWeight: 700, color: C.navy, letterSpacing: ".03em" }}>{STATS.reviews}+ Five-Star Reviews</span>
        </div>
      </header>

      {/* Photo */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 48px" }}>
        <figure className="hero-anim-d3" style={{ margin: 0 }}>
          <div style={{ borderRadius: 24, overflow: "hidden" }}>
            <img src={heroPhoto.src} alt={heroPhoto.alt} width={heroPhoto.w} height={heroPhoto.h} className="reveal-kenburns"
              style={{ width: "100%", height: 400, objectFit: "cover", objectPosition: heroPhoto.position || "center", borderRadius: 24, display: "block" }} />
          </div>
          <figcaption style={{ fontSize: 14, fontWeight: 500, color: `${C.navy}99`, marginTop: 12, textAlign: "center" }}>{heroPhoto.caption}</figcaption>
        </figure>
      </div>

      {/* Local proof */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 72px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {tiles.map((t, i) => (
            <Reveal key={i} delay={i * 0.08} style={{ height: "100%" }}>
              <div style={{ height: "100%", padding: "28px 24px", background: C.white, borderRadius: 20, boxShadow: "0 4px 16px rgba(0,0,0,.05)", textAlign: "center" }}>
                <div style={{ fontFamily: fontSerif, fontSize: 40, fontWeight: 400, lineHeight: 1.1, marginBottom: 8 }}>{t.value}</div>
                <div style={{ fontFamily: fontDisplay, fontSize: 13, fontWeight: 600, letterSpacing: ".04em", color: `${C.navy}99` }}>{t.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Local content */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 60px" }}>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>Why Pigeons Pick {city.name} Roofs</h2>
          <div style={bodyStyle}>{rich(city.problem)}</div>
        </Reveal>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>Signs You Have Birds Under Your Panels</h2>
          <ul style={{ ...bodyStyle, whiteSpace: "normal", margin: 0, paddingLeft: 22, listStyle: "disc" }}>
            {city.signs.map(s => <li key={s}>{s}</li>)}
          </ul>
          <Photo photo={problemPhoto} />
        </Reveal>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>How We Bird Proof Your Panels</h2>
          <ol style={{ ...bodyStyle, whiteSpace: "normal", margin: "0 0 20px", paddingLeft: 22, listStyle: "decimal" }}>
            {BIRD_STEPS.map(s => <li key={s.title}><strong style={{ color: C.navy, fontWeight: 600 }}>{s.title}.</strong> {s.text}</li>)}
          </ol>
          <div style={bodyStyle}>{rich(city.install)}</div>
          <Photo photo={installPhoto} ratio="4 / 5" />
        </Reveal>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>What Drives the Cost in {city.name}</h2>
          <div style={bodyStyle}>{rich(city.cost)}</div>
        </Reveal>
        <Reveal>
          <h2 style={h2Style}>Where We Work in {city.name}</h2>
          <p style={{ ...bodyStyle, marginBottom: 20 }}>We serve all of {city.name}, including {city.neighborhoods}.</p>
          <p style={bodyStyle}>
            {hasSolarPage && <>Also in {city.name}: <Link to={`/areas/${slug}`} style={linkStyle}>solar panel cleaning in {city.name}</Link>
              {hasWindowPage && <> and <Link to={`/window-cleaning/${slug}`} style={linkStyle}>window cleaning in {city.name}</Link></>}. </>}
            See our <Link to="/services/bird-proofing" style={linkStyle}>bird proofing page</Link> for the whole Coachella Valley.
          </p>
        </Reveal>
      </div>

      {/* FAQ (schema is in the page schema above) */}
      <section style={{ background: C.offwhite, padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,40px)", fontWeight: 400, marginBottom: 40, textAlign: "center" }}>
              {city.name} Bird Proofing Questions
            </h2>
          </Reveal>
          {faq.map((item, i) => (
            <Reveal key={i} delay={i * 0.06} style={{ marginBottom: 32, padding: 28, background: C.white, borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 16, fontWeight: 700, marginBottom: 12, letterSpacing: ".02em" }}>{item.q}</h3>
              <p style={{ fontSize: 15, fontWeight: 500, color: `${C.navy}aa`, lineHeight: 1.8 }}>{item.a}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection topic="pigeon" heading="What Homeowners Across the Valley Say" />

      {/* CTA */}
      <section style={{ background: C.navy, padding: "80px 24px", textAlign: "center" }}>
        <Reveal>
          <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,44px)", fontWeight: 400, color: C.cream, marginBottom: 16 }}>
            Ready to Get the Birds Out in {city.name}?
          </h2>
          <p style={{ fontSize: 18, fontWeight: 500, color: `${C.cream}bb`, marginBottom: 32, maxWidth: 600, margin: "0 auto 32px" }}>
            Free estimate in person, and {BIRD_GUARANTEE} on the finished work.
          </p>
          <button onClick={onQuizOpen} style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            background: C.sage, color: C.navy, padding: "20px 44px", borderRadius: 999,
            fontFamily: fontDisplay, fontSize: 16, fontWeight: 700, letterSpacing: ".1em",
            textTransform: "uppercase", border: "none", cursor: "pointer",
            boxShadow: `0 16px 40px ${C.sage}44`, transition: "all .3s",
          }}>
            Get a Free Quote <ArrowRight size={20} />
          </button>
        </Reveal>
      </section>

      {/* Bird proofing in other cities */}
      <section style={{ padding: "60px 24px 80px", background: C.cream }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <h3 style={{ fontFamily: fontSerif, fontSize: 28, fontWeight: 400, marginBottom: 24, textAlign: "center" }}>
              Bird Proofing in Other Cities
            </h3>
          </Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {otherCities.map(([s, a], i) => (
              <Reveal key={s} delay={i * 0.05}>
                <Link to={`/bird-proofing/${s}`} style={{
                  display: "inline-block", padding: "12px 24px", background: C.offwhite, borderRadius: 999,
                  textDecoration: "none", color: C.navy, fontFamily: fontDisplay,
                  fontSize: 13, fontWeight: 600, letterSpacing: ".04em", transition: "all .3s",
                }}>
                  {a.name}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: `"Inter",sans-serif` }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 48, marginBottom: 16 }}>404</h1>
        <p style={{ marginBottom: 24 }}>Page not found.</p>
        <Link to="/" style={{ color: "#8a9d89" }}>Back to Home</Link>
      </div>
    </div>
  );
}
