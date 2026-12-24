import { STATS } from "../data/siteStats.js";
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { SERVICES, AREAS, C, fontSerif, fontSans, fontDisplay, IMG, PHONE, PHONE_LINK, DOMAIN, trackPhoneClick } from "../data/siteData";
import { initPixel, BIRD_PIXEL_ID } from "../lib/metaPixel";
import { CITY_PAGES } from "../data/cityPages";
import SEOHead from "../components/SEOHead";
import PlansSection from "../components/PlansSection";
import { ReviewsSection, GoogleG } from "../components/ReviewMarquee";
import { Reveal, RevealStyles } from "../components/Reveal";
import { Phone, ArrowRight, ChevronRight, Star } from "lucide-react";

// The reviews that lead on each service page
const REVIEW_TOPIC = { "solar-panel-cleaning": "solar", "window-cleaning": "window", "bird-proofing": "pigeon", "holiday-lighting": "christmas" };

export default function ServicePage({ onQuizOpen }) {
  const { slug } = useParams();
  const service = SERVICES.find(s => s.slug === slug);

  // Bird-proofing page fires its own dedicated Meta pixel (PageView here, Lead
  // on a bird quote submit) so the bird ad tracks cost-per-lead in isolation.
  useEffect(() => {
    if (slug === 'bird-proofing') initPixel(BIRD_PIXEL_ID);
  }, [slug]);

  if (!service) return <NotFound />;

  const { base, cities } = CITY_PAGES[slug];
  const moreAreas = AREAS.filter(a => !cities.some(c => c.slug === a.slug));
  const otherServices = SERVICES.filter(s => s.slug !== slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.metaDescription,
    "provider": {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${DOMAIN}/#business`,
      "name": "Peace Solar & Window Cleaning",
      "telephone": "+1-760-299-5187"
    },
    "areaServed": AREAS.map(a => ({ "@type": "City", "name": a.name })),
    "url": `${DOMAIN}/services/${service.slug}`
  };

  return (
    <div style={{ minHeight: "100vh", background: C.cream, color: C.navy, fontFamily: fontSans }}>
      <SEOHead
        title={service.metaTitle}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        schema={schema}
      />
      <RevealStyles />

      {/* Breadcrumb */}
      <nav style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px 0", fontSize: 13, fontFamily: fontDisplay }}>
        <Link to="/" style={{ color: C.sage, textDecoration: "none" }}>Home</Link>
        <ChevronRight size={12} style={{ margin: "0 8px", opacity: 0.4 }} />
        <span style={{ opacity: 0.5 }}>Services</span>
        <ChevronRight size={12} style={{ margin: "0 8px", opacity: 0.4 }} />
        <span>{service.title}</span>
      </nav>

      {/* Hero */}
      <header style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 60px" }}>
        <h1 className="hero-anim" style={{ fontFamily: fontSerif, fontSize: "clamp(32px,5vw,56px)", fontWeight: 400, letterSpacing: "-.02em", marginBottom: 20, lineHeight: 1.1 }}>
          {service.heroHeadline}
        </h1>
        <p className="hero-anim-d1" style={{ fontSize: 18, fontWeight: 500, color: `${C.navy}aa`, lineHeight: 1.8, maxWidth: 720, marginBottom: 32 }}>
          {service.heroSubtext}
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

      {/* Service Image */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 60px" }}>
        <div className="hero-anim-d3" style={{ borderRadius: 24, overflow: "hidden" }}>
          <img src={service.img} alt={`${service.title} in Coachella Valley`} referrerPolicy="no-referrer" className="reveal-kenburns"
            style={{ width: "100%", height: 400, objectFit: "cover", borderRadius: 24, display: "block" }} />
        </div>
      </div>

      {/* Plans — Window Cleaning & Solar Panel Cleaning only (same section as the home page) */}
      {(slug === "window-cleaning" || slug === "solar-panel-cleaning") && (
        <PlansSection onQuizOpen={onQuizOpen} rainNote={slug === "solar-panel-cleaning"} />
      )}

      {/* Content Sections */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 60px" }}>
        {service.sections.map((section, i) => (
          <Reveal key={i} delay={i * 0.1} style={{ marginBottom: 48 }}>
            <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 400, marginBottom: 20, letterSpacing: "-.01em" }}>
              {section.heading}
            </h2>
            <div style={{ fontSize: 16, fontWeight: 500, color: `${C.navy}bb`, lineHeight: 1.9, whiteSpace: "pre-line" }}>
              {section.content.split("**").map((part, j) =>
                j % 2 === 1 ? <strong key={j} style={{ color: C.navy, fontWeight: 600 }}>{part}</strong> : part
              )}
            </div>
            {section.cta && (
              <InlineCTA heading={section.cta.heading} sub={section.cta.sub} location={`section-${i + 1}`} onQuizOpen={onQuizOpen} />
            )}
            {/* Optional finished-job photo under a section (e.g. bird-proofing "after" shots while scrolling) */}
            {section.photo && (
              <figure style={{ margin: "32px 0 0" }}>
                <img src={section.photo.src} alt={section.photo.alt} loading="lazy"
                  style={{ width: "100%", maxWidth: 520, aspectRatio: "4 / 5", height: "auto", margin: "0 auto", objectFit: "cover", objectPosition: section.photo.position || "center", borderRadius: 24, display: "block" }} />
                {section.photo.caption && (
                  <figcaption style={{ fontSize: 14, fontWeight: 500, color: `${C.navy}99`, marginTop: 12, textAlign: "center" }}>
                    {section.photo.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </Reveal>
        ))}
      </div>

      {/* CTA above the FAQ */}
      {service.faqCta && (
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 72px" }}>
          <InlineCTA heading={service.faqCta.heading} sub={service.faqCta.sub} location="above-faq" onQuizOpen={onQuizOpen} large />
        </div>
      )}

      {/* FAQ Section */}
      {service.faq && (
        <section style={{ background: C.offwhite, padding: "80px 24px" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <Reveal>
              <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,40px)", fontWeight: 400, marginBottom: 40, textAlign: "center" }}>
                Frequently Asked Questions
              </h2>
            </Reveal>
            {service.faq.map((item, i) => (
              <Reveal key={i} delay={i * 0.08} style={{ marginBottom: 32, padding: 28, background: C.white, borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
                <h3 style={{ fontFamily: fontDisplay, fontSize: 16, fontWeight: 700, marginBottom: 12, letterSpacing: ".02em" }}>
                  {item.q}
                </h3>
                <p style={{ fontSize: 15, fontWeight: 500, color: `${C.navy}aa`, lineHeight: 1.8 }}>{item.a}</p>
              </Reveal>
            ))}
          </div>

          {/* FAQ Schema */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": service.faq.map(item => ({
              "@type": "Question",
              "name": item.q,
              "acceptedAnswer": { "@type": "Answer", "text": item.a }
            }))
          })}} />
        </section>
      )}

      {/* Reviews Marquee */}
      <ReviewsSection topic={REVIEW_TOPIC[slug]} heading="What Homeowners Across the Valley Say" />

      {/* CTA Section */}
      <section style={{ background: C.navy, padding: "80px 24px", textAlign: "center" }}>
        <Reveal>
          <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(28px,4vw,44px)", fontWeight: 400, color: C.cream, marginBottom: 16 }}>
            Ready for {service.title}?
          </h2>
          <p style={{ fontSize: 18, fontWeight: 500, color: `${C.cream}bb`, marginBottom: 32, maxWidth: 600, margin: "0 auto 32px" }}>
            Get a Quick and Easy Quote. Serving all of Coachella Valley.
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

      {/* Areas Served */}
      <section style={{ padding: "80px 24px", background: C.cream }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 400, marginBottom: 32, textAlign: "center" }}>
              {service.title} Areas We Serve
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {cities.map((area, i) => (
              <Reveal key={area.slug} delay={i * 0.06} style={{ height: "100%" }}>
                <Link to={`${base}/${area.slug}`} style={{
                  display: "block", height: "100%",
                  padding: "20px 24px", background: C.offwhite, borderRadius: 14,
                  textDecoration: "none", color: C.navy, fontFamily: fontDisplay,
                  fontSize: 14, fontWeight: 600, letterSpacing: ".04em",
                  transition: "all .3s", textAlign: "center",
                }}>
                  {service.shortTitle} in {area.name}
                </Link>
              </Reveal>
            ))}
          </div>
          {moreAreas.length > 0 && (
            <p style={{ fontSize: 15, fontWeight: 500, color: `${C.navy}aa`, lineHeight: 1.8, marginTop: 24, textAlign: "center" }}>
              We also serve {moreAreas.map(a => a.name).join(", ")}.
            </p>
          )}
        </div>
      </section>

      {/* Other Services */}
      <section style={{ padding: "60px 24px 80px", background: C.offwhite }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <h3 style={{ fontFamily: fontSerif, fontSize: 28, fontWeight: 400, marginBottom: 24, textAlign: "center" }}>
              Our Other Services
            </h3>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {otherServices.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08} style={{ height: "100%" }}>
                <Link to={`/services/${s.slug}`} style={{
                  display: "block", height: "100%",
                  padding: 24, background: C.white, borderRadius: 16,
                  textDecoration: "none", color: C.navy, transition: "all .3s",
                  boxShadow: "0 2px 12px rgba(0,0,0,.04)",
                }}>
                  <h4 style={{ fontFamily: fontDisplay, fontSize: 15, fontWeight: 700, letterSpacing: ".04em", marginBottom: 8 }}>{s.title}</h4>
                  <p style={{ fontSize: 14, color: `${C.navy}88`, lineHeight: 1.6 }}>{s.heroSubtext.slice(0, 120)}...</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Mid-page call to action: quote button (opens the quiz) + call button.
// `location` is pushed to the dataLayer so we can see which CTA gets the clicks.
function InlineCTA({ heading, sub, location, onQuizOpen, large }) {
  const track = (type) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_click", cta_location: location, cta_type: type });
  };
  return (
    <div style={{
      margin: large ? 0 : "32px 0 0", padding: large ? "44px 32px" : "32px 28px",
      background: large ? C.navy : C.white, color: large ? C.cream : C.navy,
      borderRadius: 24, textAlign: "center",
      boxShadow: large ? `0 20px 48px ${C.navy}33` : "0 2px 16px rgba(0,0,0,.06)",
    }}>
      {heading && (
        <h3 style={{ fontFamily: fontSerif, fontSize: large ? "clamp(26px,3.6vw,36px)" : "clamp(22px,3vw,28px)", fontWeight: 400, marginBottom: sub ? 10 : 22, letterSpacing: "-.01em" }}>
          {heading}
        </h3>
      )}
      {sub && (
        <p style={{ fontSize: 16, fontWeight: 500, opacity: .75, lineHeight: 1.6, marginBottom: 24, textWrap: "balance" }}>{sub}</p>
      )}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <button onClick={() => { track("quote"); onQuizOpen(); }} style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          background: C.sage, color: C.navy, padding: "16px 34px", borderRadius: 999,
          fontFamily: fontDisplay, fontSize: 14, fontWeight: 700, letterSpacing: ".1em",
          textTransform: "uppercase", border: "none", cursor: "pointer",
          boxShadow: `0 12px 32px ${C.sage}44`,
        }}>
          Get a Free Quote <ArrowRight size={18} />
        </button>
        <a href={PHONE_LINK} onClick={(e) => { track("call"); trackPhoneClick(e); }} style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: large ? "transparent" : C.navy, color: C.cream, padding: "16px 26px", borderRadius: 999,
          border: large ? `1.5px solid ${C.cream}55` : "none",
          fontFamily: fontDisplay, fontSize: 14, fontWeight: 700, letterSpacing: ".1em",
          textTransform: "uppercase", textDecoration: "none",
        }}>
          <Phone size={14} /> {PHONE}
        </a>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: `"Inter",sans-serif` }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 48, marginBottom: 16 }}>404</h1>
        <p style={{ marginBottom: 24 }}>Service not found.</p>
        <Link to="/" style={{ color: "#8a9d89" }}>Back to Home</Link>
      </div>
    </div>
  );
}
