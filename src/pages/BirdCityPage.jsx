// /bird-proofing/<city>: solar panel bird proofing for one city. Shared pieces: components/Kit.jsx. Own styles: styles/birds.css.
// Some bird cities (Thousand Palms) aren't in AREAS, so links to that city's solar or window page only show when it exists.
// The bird ad pixel is NOT loaded here on purpose (it would change the bird ad numbers).
import { STATS } from "../data/siteStats.js";
import { useParams, Link } from "react-router-dom";
import { AREAS, DOMAIN, BUSINESS_NAME, BIRD_GUARANTEE } from "../data/siteData";
import { BIRD_CITIES, BIRD_STEPS, BIRD_SHARED_FAQ } from "../data/birdCities";
import { WINDOW_CITIES } from "../data/windowCities";
import SEOHead from "../components/SEOHead";
import { ReviewsSection } from "../components/ReviewMarquee";
import { PageHero, Facts, Split, RichText, Photo, ClipFrame, PauseButton, Faq, Closing, Pills } from "../components/Kit";
import "../styles/birds.css";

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
    <main className={`birds-page ${slug}`}>
      <SEOHead title={`Bird Proofing & Pigeon Control ${city.name}, CA | Peace`} description={city.metaDescription} path={path} schema={schema} />

      <PageHero
        crumbs={[["Home", "/"], ["Bird Proofing", "/services/bird-proofing"], [city.name]]}
        eyebrow={<>{city.name}, California</>}
        title={`Solar Panel Bird Proofing in ${city.name}`}
        sub={city.heroSubtext}
        img={{ src: heroPhoto.src, alt: heroPhoto.alt, position: heroPhoto.position, width: heroPhoto.w, height: heroPhoto.h }}
        caption={heroPhoto.caption}
        onQuizOpen={onQuizOpen}
      />
      <Facts items={tiles} />

      <Split title={`Why Pigeons Pick ${city.name} Roofs`}><RichText text={city.problem} /></Split>

      <Split title="Signs You Have Birds Under Your Panels" tone="white" flip media={<Photo {...problemPhoto} className="land" />}>
        <ul className="dots">{city.signs.map(s => <li key={s}><i /><span>{s}</span></li>)}</ul>
      </Split>

      {/* The work: steps beside the clip, then this city's details beside a finished job */}
      <section className="split navy how">
        <div className="lead">
          <h2>How We Bird Proof Your Panels</h2>
          <ol className="body steps count-up">
            {BIRD_STEPS.map(s => <li key={s.title}><span><strong>{s.title}.</strong> {s.text}</span></li>)}
          </ol>
        </div>
        <div className="reel"><ClipFrame name="bird" /><PauseButton /></div>
        <Photo {...installPhoto} className="done" />
        <div className="body"><RichText text={city.install} /></div>
      </section>

      <ReviewsSection topic="pigeon" heading="What Homeowners Across the Valley Say" />

      <section className="split pair">
        <div>
          <h2>What Drives the Cost in {city.name}</h2>
          <div className="body"><RichText text={city.cost} /></div>
        </div>
        <div>
          <h2>Where We Work in {city.name}</h2>
          <div className="body">
            <p>We serve all of {city.name}, including {city.neighborhoods}.</p>
            <p>
              {hasSolarPage && <>Also in {city.name}: <Link to={`/areas/${slug}`}>solar panel cleaning in {city.name}</Link>
                {hasWindowPage && <> and <Link to={`/window-cleaning/${slug}`}>window cleaning in {city.name}</Link></>}. </>}
              See our <Link to="/services/bird-proofing">bird proofing page</Link> for the whole Coachella Valley.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ schema is in the page schema above */}
      <Faq title={`${city.name} Bird Proofing Questions`} items={faq} />
      <Closing title={<>Ready to Get the Birds Out in {city.name}?</>} onQuizOpen={onQuizOpen}>
        Free estimate in person, and {BIRD_GUARANTEE} on the finished work.
      </Closing>
      <Pills title="Bird Proofing in Other Cities" items={otherCities.map(([s, a]) => ({ to: `/bird-proofing/${s}`, name: a.name }))} />
    </main>
  );
}

function NotFound() {
  return (
    <header className="hero inner"><div className="txt"><h1>404</h1><p>Page not found.</p><Link className="btn line" to="/">Back to Home</Link></div></header>
  );
}
