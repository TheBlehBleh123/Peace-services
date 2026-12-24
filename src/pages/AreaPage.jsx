// /areas/<city>: solar panel cleaning for one city. Windows, bird proofing and Christmas lights
// have their own pages, linked from the service cards.
import { STATS } from "../data/siteStats.js";
import { useParams, Link } from "react-router-dom";
import { AREAS, SERVICES, C, fontSerif, fontSans, fontDisplay, PHONE, PHONE_LINK, DOMAIN, BUSINESS_NAME, trackPhoneClick } from "../data/siteData";
import { SOLAR_CITIES, SOLAR_PROCESS } from "../data/solarCities";
import { cityLink } from "../data/cityPages";
import SEOHead from "../components/SEOHead";
import { ReviewsSection, GoogleG } from "../components/ReviewMarquee";
import { Reveal, RevealStyles } from "../components/Reveal";
import { Phone, ArrowRight, ChevronRight, MapPin, Star } from "lucide-react";

const cardText = {
  "solar-panel-cleaning": () => "How we clean solar panels, and what to expect on the day.",
  "window-cleaning": city => `Inside and out for ${city} homes, with screens and tracks done on interior visits.`,
  "bird-proofing": () => "Nests cleared and mesh fitted, so birds stay out from under your panels.",
  "holiday-lighting": () => "We provide the lights, put them up, take them down and store them.",
};

// "**bold**" in content strings, same as the service pages
const rich = text => text.split("**").map((part, j) =>
  j % 2 === 1 ? <strong key={j} style={{ color: C.navy, fontWeight: 600 }}>{part}</strong> : part);

const h2Style = { fontFamily: fontSerif, fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 400, marginBottom: 20, letterSpacing: "-.01em" };
const bodyStyle = { fontSize: 16, fontWeight: 500, color: `${C.navy}bb`, lineHeight: 1.9, whiteSpace: "pre-line" };

export default function AreaPage({ onQuizOpen }) {
  const { slug } = useParams();
  const area = AREAS.find(a => a.slug === slug);
  const details = SOLAR_CITIES[slug];

  if (!area || !details) return <NotFound />;

  const otherAreas = AREAS.filter(a => a.slug !== slug);

  const path = `/areas/${area.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": `Solar Panel Cleaning in ${area.name}, CA`,
        "serviceType": "Solar panel cleaning",
        "description": details.metaDescription,
        "url": `${DOMAIN}${path}`,
        "provider": { "@type": "HomeAndConstructionBusiness", "@id": `${DOMAIN}/#business`, "name": BUSINESS_NAME, "telephone": "+1-760-299-5187" },
        "areaServed": { "@type": "City", "name": area.name, "containedInPlace": { "@type": "State", "name": "California" } },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
          { "@type": "ListItem", "position": 2, "name": "Solar Panel Cleaning", "item": `${DOMAIN}/services/solar-panel-cleaning` },
          { "@type": "ListItem", "position": 3, "name": area.name, "item": `${DOMAIN}${path}` },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": details.faq.map(item => ({ "@type": "Question", "name": item.q, "acceptedAnswer": { "@type": "Answer", "text": item.a } })),
      },
    ],
  };

  return (
    <div style={{ minHeight: "100vh", background: C.cream, color: C.navy, fontFamily: fontSans }}>
      <SEOHead title={`Solar Panel Cleaning ${area.name}, CA | Peace`} description={details.metaDescription} path={path} schema={schema} />
      <RevealStyles />

      {/* Breadcrumb */}
      <nav style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px 0", fontSize: 13, fontFamily: fontDisplay }}>
        <Link to="/" style={{ color: C.sage, textDecoration: "none" }}>Home</Link>
        <ChevronRight size={12} style={{ margin: "0 8px", opacity: 0.4 }} />
        <Link to="/services/solar-panel-cleaning" style={{ color: C.sage, textDecoration: "none" }}>Solar Panel Cleaning</Link>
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
          Solar Panel Cleaning in {area.name}
        </h1>
        <p className="hero-anim-d1" style={{ fontSize: 18, fontWeight: 500, color: `${C.navy}aa`, lineHeight: 1.8, maxWidth: 720, marginBottom: 32 }}>
          {details.heroSubtext}
        </p>
        <div className="hero-anim-d2" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button onClick={onQuizOpen} style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: C.sage, color: C.navy, padding: "16px 36px", borderRadius: 999,
            fontFamily: fontDisplay, fontSize: 14, fontWeight: 700, letterSpacing: ".1em",
            textTransform: "uppercase", border: "none", cursor: "pointer",
            boxShadow: `0 12px 32px ${C.sage}44`,
          }}>
            Get a Free Quote <ArrowRight size={18} />
          </button>
          <a href={PHONE_LINK} onClick={trackPhoneClick} style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: C.navy, color: C.cream, padding: "16px 28px", borderRadius: 999,
            fontFamily: fontDisplay, fontSize: 14, fontWeight: 700, letterSpacing: ".1em",
            textTransform: "uppercase", textDecoration: "none",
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
          <img src="/images/solar-crew.jpg" width="1400" height="1050" alt="Jack from Peace washing rooftop solar panels with a soft brush on a long pole" className="reveal-kenburns"
            style={{ width: "100%", height: 400, objectFit: "cover", borderRadius: 24, display: "block" }} />
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 60px" }}>
        <Reveal>
          <h2 style={h2Style}>What {area.name} Solar Panels Deal With</h2>
          <div style={bodyStyle}>{rich(details.localContent)}</div>
        </Reveal>
        <Reveal style={{ marginTop: 48 }}>
          <h2 style={h2Style}>How We Clean Your Panels</h2>
          <div style={bodyStyle}>{rich(SOLAR_PROCESS)}</div>
        </Reveal>
      </div>

      {/* Services Available */}
      <section style={{ background: C.offwhite, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,40px)", fontWeight: 400, marginBottom: 40, textAlign: "center" }}>
              Services Available in {area.name}
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08} style={{ height: "100%" }}>
                <Link to={s.slug === "solar-panel-cleaning" ? `/services/${s.slug}` : cityLink(s.slug, area.slug)} style={{
                  display: "block", height: "100%",
                  padding: 28, background: C.white, borderRadius: 20, textDecoration: "none", color: C.navy,
                  boxShadow: "0 4px 16px rgba(0,0,0,.05)", transition: "transform .3s",
                }}>
                  <img src={s.img} alt={s.title} loading="lazy" referrerPolicy="no-referrer"
                    style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 12, marginBottom: 16 }} />
                  <h3 style={{ fontFamily: fontDisplay, fontSize: 15, fontWeight: 700, letterSpacing: ".04em", marginBottom: 8 }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 14, color: `${C.navy}88`, lineHeight: 1.6 }}>
                    {cardText[s.slug]?.(area.name)}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Local Details */}
      <section style={{ padding: "80px 24px", background: C.cream }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: fontSerif, fontSize: 32, fontWeight: 400, marginBottom: 24 }}>
              Neighborhoods We Serve in {area.name}
            </h2>
            <p style={{ fontSize: 16, fontWeight: 500, color: `${C.navy}bb`, lineHeight: 1.8, marginBottom: 24 }}>
              {details.neighborhoods}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 style={{ fontFamily: fontDisplay, fontSize: 16, fontWeight: 700, letterSpacing: ".04em", marginBottom: 12, marginTop: 40 }}>
              Who We Serve in {area.name}
            </h3>
            <p style={{ fontSize: 16, fontWeight: 500, color: `${C.navy}bb`, lineHeight: 1.8 }}>
              {details.customerTypes}
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ (schema is in the page schema above) */}
      <section style={{ background: C.offwhite, padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,40px)", fontWeight: 400, marginBottom: 40, textAlign: "center" }}>
              {area.name} Solar Panel Cleaning FAQ
            </h2>
          </Reveal>
          {details.faq.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.06} style={{ marginBottom: 32, padding: 28, background: C.white, borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
              <h3 style={{ fontFamily: fontDisplay, fontSize: 16, fontWeight: 700, marginBottom: 12, letterSpacing: ".02em" }}>{item.q}</h3>
              <p style={{ fontSize: 15, fontWeight: 500, color: `${C.navy}aa`, lineHeight: 1.8 }}>{item.a}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Reviews Marquee */}
      <ReviewsSection topic="solar" heading="What Coachella Valley Homeowners Say" />

      {/* CTA */}
      <section style={{ background: C.navy, padding: "80px 24px", textAlign: "center" }}>
        <Reveal>
          <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,44px)", fontWeight: 400, color: C.cream, marginBottom: 16 }}>
            Ready for Clean Solar Panels in {area.name}?
          </h2>
          <p style={{ fontSize: 18, fontWeight: 500, color: `${C.cream}bb`, marginBottom: 32, maxWidth: 600, margin: "0 auto 32px" }}>
            Get a Quick and Easy Quote. {STATS.families}+ families served. {STATS.reviews}+ five-star reviews.
          </p>
          <button onClick={onQuizOpen} style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            background: C.sage, color: C.navy, padding: "20px 44px", borderRadius: 999,
            fontFamily: fontDisplay, fontSize: 16, fontWeight: 700, letterSpacing: ".1em",
            textTransform: "uppercase", border: "none", cursor: "pointer",
            boxShadow: `0 16px 40px ${C.sage}44`,
          }}>
            Get a Free Quote <ArrowRight size={20} />
          </button>
        </Reveal>
      </section>

      {/* Other Areas */}
      <section style={{ padding: "60px 24px 80px", background: C.cream }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <h3 style={{ fontFamily: fontSerif, fontSize: 28, fontWeight: 400, marginBottom: 24, textAlign: "center" }}>
              Solar Panel Cleaning in Other Cities
            </h3>
          </Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {otherAreas.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.05}>
                <Link to={`/areas/${a.slug}`} style={{
                  display: "inline-block",
                  padding: "12px 24px", background: C.offwhite, borderRadius: 999,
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
        <p style={{ marginBottom: 24 }}>Area not found.</p>
        <Link to="/" style={{ color: "#8a9d89" }}>Back to Home</Link>
      </div>
    </div>
  );
}
