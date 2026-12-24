// Service pages: /services/<slug>. Words come from data/siteData, shared pieces from components/Kit, extra styles from styles/service.css.
import { Fragment, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { SERVICES, AREAS, PHONE, PHONE_LINK, DOMAIN, trackPhoneClick } from "../data/siteData";
import { initPixel, BIRD_PIXEL_ID } from "../lib/metaPixel";
import { CITY_PAGES } from "../data/cityPages";
import SEOHead from "../components/SEOHead";
import { Clip, Closing, Faq, PageHero, PauseButton, Photo, Pills, Plans, RichText, Split, Wall } from "../components/Kit";
import { ReviewsSection } from "../components/ReviewMarquee";
import "../styles/service.css";

// The reviews that lead on each service page
const REVIEW_TOPIC = { "solar-panel-cleaning": "solar", "window-cleaning": "window", "bird-proofing": "pigeon", "holiday-lighting": "christmas" };

// The silent clip that stands for each service, at the top of its own page and on the cards of the others
const CLIP = { "solar-panel-cleaning": "solar", "window-cleaning": "window", "bird-proofing": "bird", "holiday-lighting": "lights" };

// Which part of the page's main photo stays in view when it's cropped tall
const MAIN_POSITION = { "solar-panel-cleaning": "18% 50%", "window-cleaning": "24% 50%", "holiday-lighting": "82% 50%" };

// Decorative pictures (empty alt) beside the 2nd and 3rd text, one per house
const EXTRA = {
  "window-cleaning": [null, <figure className="clip"><Clip name="hero-wide" phone="hero-phone" poster="hero-video" /></figure>],
  "solar-panel-cleaning": [<Photo src="/images/solar-crew.jpg" alt="" w="1400" h="1050" className="land" />],
  "holiday-lighting": [<Photo src="/images/christmas-lights/modern-pool-home.jpg" alt="" w="1024" h="682" className="land" />],
};
const LIGHT_SHOTS = ["multicolor-roofline", "wrapped-palms-villa"];
const TONES = ["cream", "white", "cream"];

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

  const hasPlans = slug === "window-cleaning" || slug === "solar-panel-cleaning";
  const bird = slug === "bird-proofing"; // opens with the problem (droppings photo), the clip comes after
  const main = { src: service.img, alt: `${service.title} in Coachella Valley` };
  const photoOf = section => section?.photo && <Photo {...section.photo} w="900" h="1200" />;
  // The first text sits beside the main photo, so its own photo moves down to the next text, and that one's to its quote band.
  const media = [
    bird ? <figure className="clip reel"><Clip name="bird" /><PauseButton /></figure>
      : <Photo {...main} w="1400" h="1050" position={MAIN_POSITION[slug]} className="fill" />,
    photoOf(service.sections[0]) || EXTRA[slug]?.[0],
    photoOf(service.sections[2]) || EXTRA[slug]?.[1],
  ];

  return (
    <main className={`service-page ${CLIP[slug]}`}>
      <SEOHead
        title={service.metaTitle}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        schema={schema}
      />

      <PageHero crumbs={[["Home", "/"], ["Services"], [service.title]]} title={service.heroHeadline} sub={service.heroSubtext}
        {...(bird ? { img: { ...main, width: 1400, height: 1050, position: "70% 60%" } } : { clip: CLIP[slug] })} onQuizOpen={onQuizOpen} />

      {service.sections.map((section, i) => (
        <Fragment key={section.heading}>
          <Split title={section.heading} tone={TONES[i]} media={media[i]} flip={i > 0}><RichText text={section.content} /></Split>
          {section.cta && <Ask {...section.cta} location={`section-${i + 1}`} onQuizOpen={onQuizOpen} media={photoOf(section)} />}
          {i === 0 && hasPlans && <Plans onQuizOpen={onQuizOpen} rainNote={slug === "solar-panel-cleaning"} />}
        </Fragment>
      ))}

      {slug === "holiday-lighting" && (
        <section className="shots night">{LIGHT_SHOTS.map(n => <Photo key={n} src={`/images/christmas-lights/${n}.jpg`} alt="" w="1080" h="720" />)}</section>
      )}

      <ReviewsSection topic={REVIEW_TOPIC[slug]} heading="What Homeowners Across the Valley Say" />

      {service.faqCta && <Ask {...service.faqCta} location="above-faq" onQuizOpen={onQuizOpen} />}

      {service.faq && (
        <Faq title="Frequently Asked Questions" items={service.faq}>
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
        </Faq>
      )}

      <Pills as="h2" title={<>{service.title} Areas We Serve</>} items={cities.map(a => ({ to: `${base}/${a.slug}`, name: `${service.shortTitle} in ${a.name}` }))}>
        {moreAreas.length > 0 && <p>We also serve {moreAreas.map(a => a.name).join(", ")}.</p>}
      </Pills>

      <section className="svc">
        <h3 className="h">Our Other Services</h3>
        <Wall as="h4" items={otherServices.map(s => ({ to: `/services/${s.slug}`, title: s.title, clip: CLIP[s.slug], img: `/media/${CLIP[s.slug]}.jpg`, text: <>{s.heroSubtext.slice(0, 120)}...</> }))} />
      </section>

      <Closing title={<>Ready for {service.title}?</>} onQuizOpen={onQuizOpen}>Get a Quick and Easy Quote. Serving all of Coachella Valley.</Closing>
    </main>
  );
}

// Mid-page call to action: quote button (opens the quiz) + call button.
// `location` is pushed to the dataLayer so we can see which CTA gets the clicks.
function Ask({ heading, sub, location, onQuizOpen, media }) {
  const track = (type) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cta_click", cta_location: location, cta_type: type });
  };
  return (
    <section className={`ask ${media ? "with" : ""}`}>
      <div>
        {heading && <h3>{heading}</h3>}
        {sub && <p>{sub}</p>}
        <div className="acts">
          <button type="button" className="btn main" onClick={() => { track("quote"); onQuizOpen(); }}>Get a Free Quote</button>
          <a className="btn line" href={PHONE_LINK} onClick={(e) => { track("call"); trackPhoneClick(e); }}>{PHONE}</a>
        </div>
      </div>
      {media}
    </section>
  );
}

function NotFound() {
  return (
    <main className="service-page">
      <section className="missing"><h1>404</h1><p>Service not found.</p><Link className="btn main" to="/">Back to Home</Link></section>
    </main>
  );
}
