// /window-cleaning/<city>: window cleaning for one city. Same look and pieces as the service pages
// (hero, plans, content, FAQ, reviews, CTA). The city hub (/areas/<city>) covers everything else we do there.
import { STATS } from "../data/siteStats.js";
import { useParams, Link } from "react-router-dom";
import { AREAS, SERVICES, C, fontSerif, fontSans, fontDisplay, PHONE, PHONE_LINK, DOMAIN, BUSINESS_NAME, trackPhoneClick } from "../data/siteData";
import { WINDOW_CITIES, WINDOW_INCLUDED, WINDOW_SHARED_FAQ } from "../data/windowCities";
import SEOHead from "../components/SEOHead";
import PlansSection from "../components/PlansSection";
import { ReviewsSection, GoogleG } from "../components/ReviewMarquee";
import { Reveal, RevealStyles } from "../components/Reveal";
import { Phone, ArrowRight, ChevronRight, MapPin, Star } from "lucide-react";

const windowService = SERVICES.find(s => s.slug === "window-cleaning");

// "**bold**" in content strings, same as the service pages
const rich = text => text.split("**").map((part, j) =>
  j % 2 === 1 ? <strong key={j} style={{ color: C.navy, fontWeight: 600 }}>{part}</strong> : part);

const h2Style = { fontFamily: fontSerif, fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 400, marginBottom: 20, letterSpacing: "-.01em" };
const bodyStyle = { fontSize: 16, fontWeight: 500, color: `${C.navy}bb`, lineHeight: 1.9, whiteSpace: "pre-line" };

export default function WindowCityPage({ onQuizOpen }) {
  const { slug } = useParams();
  const area = AREAS.find(a => a.slug === slug);
  const city = WINDOW_CITIES[slug];
  if (!area || !city) return <NotFound />;

  const path = `/window-cleaning/${area.slug}`;
  const faq = [...city.faq, ...WINDOW_SHARED_FAQ(area.name)];
  const otherCities = AREAS.filter(a => a.slug !== slug && WINDOW_CITIES[a.slug]);
  const otherServices = SERVICES.filter(s => s.slug !== "window-cleaning");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": `Window Cleaning in ${area.name}, CA`,
        "serviceType": "Window cleaning",
        "description": city.metaDescription,
        "url": `${DOMAIN}${path}`,
        "provider": { "@type": "HomeAndConstructionBusiness", "@id": `${DOMAIN}/#business`, "name": BUSINESS_NAME, "telephone": "+1-760-299-5187" },
        "areaServed": { "@type": "City", "name": area.name, "containedInPlace": { "@type": "State", "name": "California" } },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
          { "@type": "ListItem", "position": 2, "name": "Window Cleaning", "item": `${DOMAIN}/services/window-cleaning` },
          { "@type": "ListItem", "position": 3, "name": area.name, "item": `${DOMAIN}${path}` },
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
      <SEOHead title={`Window Cleaning ${area.name}, CA | ${BUSINESS_NAME}`} description={city.metaDescription} path={path} schema={schema} />
      <RevealStyles />

      {/* Breadcrumb */}
      <nav style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px 0", fontSize: 13, fontFamily: fontDisplay }}>
        <Link to="/" style={{ color: C.sage, textDecoration: "none" }}>Home</Link>
        <ChevronRight size={12} style={{ margin: "0 8px", opacity: 0.4 }} />
        <Link to="/services/window-cleaning" style={{ color: C.sage, textDecoration: "none" }}>Window Cleaning</Link>
        <ChevronRight size={12} style={{ margin: "0 8px", opacity: 0.4 }} />
        <span>{area.name}</span>
      </nav>

      {/* Hero */}
      <header style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 60px" }}>
        <div className="hero-anim" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <MapPin size={20} color={C.sage} />
          <span style={{ fontFamily: fontDisplay, fontSize: 13, fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase", color: C.sage }}>
            {area.name}, California
          </span>
        </div>
        <h1 className="hero-anim" style={{ fontFamily: fontSerif, fontSize: "clamp(32px,5vw,56px)", fontWeight: 400, letterSpacing: "-.02em", marginBottom: 20, lineHeight: 1.1 }}>
          Window Cleaning in {area.name}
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
        <div className="hero-anim-d3" style={{ borderRadius: 24, overflow: "hidden" }}>
          <img src={windowService.img} alt={`Window cleaning in ${area.name}, California`} referrerPolicy="no-referrer" className="reveal-kenburns"
            style={{ width: "100%", height: 400, objectFit: "cover", borderRadius: 24, display: "block" }} />
        </div>
      </div>

      {/* Local proof */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 72px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {[city.stat,
            city.stat.value === `${STATS.reviews}+` ? { value: "Palm Desert", label: "Where our shop and crews are based" } : { value: `${STATS.reviews}+`, label: "Five-star Google reviews" },
            { value: "Unlimited", label: "Rain insurance on quarterly plans" }].map((t, i) => (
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
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 24px" }}>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>Window Cleaning Built for {area.name} Homes</h2>
          <div style={bodyStyle}>{rich(city.intro)}</div>
        </Reveal>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>What Your {area.name} Windows Are Up Against</h2>
          <div style={bodyStyle}>{rich(city.localChallenges)}</div>
        </Reveal>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>What's Included</h2>
          <div style={bodyStyle}>{rich(WINDOW_INCLUDED)}</div>
        </Reveal>
      </div>

      {/* Plans: same section as the home page and the window service page */}
      <PlansSection onQuizOpen={onQuizOpen} />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 60px" }}>
        <Reveal style={{ marginBottom: 48 }}>
          <h2 style={h2Style}>When to Schedule Window Cleaning in {area.name}</h2>
          <div style={bodyStyle}>{rich(city.timing)}</div>
        </Reveal>
        <Reveal>
          <h2 style={h2Style}>{area.name} Neighborhoods We Serve</h2>
          <p style={{ ...bodyStyle, marginBottom: 20 }}>{city.neighborhoods}, and every other part of {area.name}.</p>
          <p style={bodyStyle}>
            Also in {area.name}: <Link to={`/areas/${area.slug}`} style={{ color: C.navy, fontWeight: 600 }}>everything we do in {area.name}</Link>, including{" "}
            {otherServices.map((s, i) => (
              <span key={s.slug}>
                <Link to={`/services/${s.slug}`} style={{ color: C.navy, fontWeight: 600 }}>{s.title.toLowerCase()}</Link>
                {i < otherServices.length - 2 ? ", " : i === otherServices.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </Reveal>
      </div>

      {/* FAQ (schema is in the page schema above) */}
      <section style={{ background: C.offwhite, padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,40px)", fontWeight: 400, marginBottom: 40, textAlign: "center" }}>
              {area.name} Window Cleaning FAQ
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
      <ReviewsSection topic="window" heading={`Trusted by Homeowners in ${area.name}`} />

      {/* CTA */}
      <section style={{ background: C.navy, padding: "80px 24px", textAlign: "center" }}>
        <Reveal>
          <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,44px)", fontWeight: 400, color: C.cream, marginBottom: 16 }}>
            Ready for Clear Windows in {area.name}?
          </h2>
          <p style={{ fontSize: 18, fontWeight: 500, color: `${C.cream}bb`, marginBottom: 32, maxWidth: 600, margin: "0 auto 32px" }}>
            Get a Quick and Easy Quote. {STATS.families}+ families served. {STATS.reviews}+ five-star reviews.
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

      {/* Window cleaning in other cities */}
      <section style={{ padding: "60px 24px 80px", background: C.cream }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <h3 style={{ fontFamily: fontSerif, fontSize: 28, fontWeight: 400, marginBottom: 24, textAlign: "center" }}>
              Window Cleaning in Other Cities
            </h3>
          </Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {otherCities.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.05}>
                <Link to={`/window-cleaning/${a.slug}`} style={{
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
