// /areas/<city>: solar panel cleaning for one city. Windows, bird proofing and Christmas lights
// have their own pages, linked from the service photos. Shared pieces: components/Kit.jsx, extra styles: styles/windows.css.
import { STATS } from "../data/siteStats.js";
import { useParams, Link } from "react-router-dom";
import { AREAS, SERVICES, DOMAIN, BUSINESS_NAME } from "../data/siteData";
import { SOLAR_CITIES, SOLAR_PROCESS } from "../data/solarCities";
import { cityLink } from "../data/cityPages";
import SEOHead from "../components/SEOHead";
import { Closing, Faq, PageHero, Photo, Pills, RichText, Split, Wall } from "../components/Kit";
import { ReviewsSection } from "../components/ReviewMarquee";
import "../styles/windows.css";

const cardText = {
  "solar-panel-cleaning": () => "How we clean solar panels, and what to expect on the day.",
  "window-cleaning": city => `Inside and out for ${city} homes, with screens and tracks done on interior visits.`,
  "bird-proofing": () => "Nests cleared and mesh fitted, so birds stay out from under your panels.",
  "holiday-lighting": () => "We provide the lights, put them up, take them down and store them.",
};

export default function AreaPage({ onQuizOpen }) {
  const { slug } = useParams();
  const area = AREAS.find(a => a.slug === slug);
  const details = SOLAR_CITIES[slug];

  if (!area || !details) return <NotFound />;

  const otherAreas = AREAS.filter(a => a.slug !== slug);

  const services = SERVICES.map(s => ({
    to: s.slug === "solar-panel-cleaning" ? `/services/${s.slug}` : cityLink(s.slug, area.slug),
    title: s.title, text: cardText[s.slug]?.(area.name), img: s.img, alt: s.title,
  }));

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
    <main className="city-page solar-page">
      <SEOHead title={`Solar Panel Cleaning ${area.name}, CA | Peace`} description={details.metaDescription} path={path} schema={schema} />

      <PageHero clip="solar" onQuizOpen={onQuizOpen}
        crumbs={[["Home", "/"], ["Solar Panel Cleaning", "/services/solar-panel-cleaning"], [area.name]]}
        eyebrow={<>{area.name}, California</>} title={<>Solar Panel Cleaning <span className="nb">{`in ${area.name}`}</span></>} sub={details.heroSubtext} />

      <Split title={`What ${area.name} Solar Panels Deal With`}
        media={<Photo src="/images/solar-crew.jpg" alt="Jack from Peace washing rooftop solar panels with a soft brush on a long pole" w="1400" h="1050" position="18% 50%" />}>
        <RichText text={details.localContent} />
      </Split>

      <Split title="How We Clean Your Panels" tone="navy"><RichText text={SOLAR_PROCESS} /></Split>

      <section className="svc">
        <h2>Services Available in {area.name}</h2>
        <Wall items={services} />
      </section>

      <ReviewsSection topic="solar" heading="What Coachella Valley Homeowners Say" />

      <section className="pair">
        <div data-a="rise">
          <h2>Neighborhoods We Serve in {area.name}</h2>
          <p>{details.neighborhoods}</p>
        </div>
        <div data-a="rise">
          <h3>Who We Serve in {area.name}</h3>
          <p>{details.customerTypes}</p>
        </div>
      </section>

      <Faq title={`${area.name} Solar Panel Cleaning FAQ`} items={details.faq} />
      <Closing title={<>Ready for Clean Solar Panels in {area.name}?</>} onQuizOpen={onQuizOpen}>
        Get a Quick and Easy Quote. {STATS.families}+ families served. {STATS.reviews}+ <span className="nb">five-star</span> reviews.
      </Closing>
      <Pills title="Solar Panel Cleaning in Other Cities" items={otherAreas.map(a => ({ to: `/areas/${a.slug}`, name: a.name }))} />
    </main>
  );
}

function NotFound() {
  return (
    <section className="lost">
      <h1>404</h1>
      <p>Area not found.</p>
      <Link to="/">Back to Home</Link>
    </section>
  );
}
