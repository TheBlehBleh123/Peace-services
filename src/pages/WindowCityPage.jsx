// /window-cleaning/<city>: window cleaning for one city. Shared pieces: components/Kit.jsx, extra styles: styles/windows.css.
// /areas/<city> is the solar page for the same city.
import { STATS } from "../data/siteStats.js";
import { useParams, Link } from "react-router-dom";
import { AREAS, SERVICES, DOMAIN, BUSINESS_NAME } from "../data/siteData";
import { WINDOW_CITIES, WINDOW_INCLUDED, WINDOW_SHARED_FAQ } from "../data/windowCities";
import { cityLink } from "../data/cityPages";
import SEOHead from "../components/SEOHead";
import { Clip, Closing, Facts, Faq, PageHero, Photo, Pills, Plans, RichText, Split } from "../components/Kit";
import { ReviewsSection } from "../components/ReviewMarquee";
import "../styles/windows.css";

const windowService = SERVICES.find(s => s.slug === "window-cleaning");

const FACTS = [
  { value: "Palm Desert", label: "Where our shop and crews are based" },
  { value: `${STATS.reviews}+`, label: "Five-star Google reviews" },
  { value: "Unlimited", label: "Rain insurance on quarterly plans" },
];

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
    <main className="city-page windows-page">
      <SEOHead title={`Window Cleaning ${area.name}, CA | Peace`} description={city.metaDescription} path={path} schema={schema} />

      <PageHero clip="window" onQuizOpen={onQuizOpen}
        crumbs={[["Home", "/"], ["Window Cleaning", "/services/window-cleaning"], [area.name]]}
        eyebrow={<>{area.name}, California</>} title={<>Window Cleaning <span className="nb">{`in ${area.name}`}</span></>} sub={city.heroSubtext} />
      <Facts items={FACTS} />

      <Split title={`Window Cleaning Built for ${area.name} Homes`} flip
        media={<Photo src={windowService.img} alt={`Window cleaning in ${area.name}, California`} w="1400" h="1050" position="22% 50%" />}>
        <RichText text={city.intro} />
      </Split>

      <section className="trio">
        <h2>What Your {area.name} Windows Are Up Against</h2>
        <div><RichText text={city.localChallenges} /></div>
      </section>

      <Split title="What's Included" tone="white"
        media={<figure className="clip"><Clip name="hero-wide" phone="hero-phone" poster="hero-video" /></figure>}>
        <RichText text={WINDOW_INCLUDED} />
      </Split>

      <Plans onQuizOpen={onQuizOpen} />

      <section className="pair">
        <div data-a="rise">
          <h2>When to Schedule Window Cleaning in {area.name}</h2>
          <RichText text={city.timing} />
        </div>
        <div data-a="rise">
          <h2>{area.name} Neighborhoods We Serve</h2>
          <p>{city.neighborhoods}, and every other part of {area.name}.</p>
          <p>
            Also in {area.name}:{" "}
            {otherServices.map((s, i) => (
              <span key={s.slug}>
                <Link to={cityLink(s.slug, area.slug)}>{s.title.toLowerCase()}</Link>
                {i < otherServices.length - 2 ? ", " : i === otherServices.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <ReviewsSection topic="window" heading="What Homeowners Across the Valley Say" />
      <Faq title={`${area.name} Window Cleaning FAQ`} items={faq} />
      <Closing title={<>Ready for Clear Windows in {area.name}?</>} onQuizOpen={onQuizOpen}>
        Get a Quick and Easy Quote. {STATS.families}+ families served. {STATS.reviews}+ <span className="nb">five-star</span> reviews.
      </Closing>
      <Pills title="Window Cleaning in Other Cities" items={otherCities.map(a => ({ to: `/window-cleaning/${a.slug}`, name: a.name }))} />
    </main>
  );
}

function NotFound() {
  return (
    <section className="lost">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/">Back to Home</Link>
    </section>
  );
}
