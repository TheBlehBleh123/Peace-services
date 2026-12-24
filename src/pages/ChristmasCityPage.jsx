// /christmas-light-installation/<city>: Christmas lights for one city. Shared pieces: components/Kit.jsx. Own styles: styles/birds.css.
// The lights clip is left out on purpose: never two photos of the same house on one page.
import { STATS } from "../data/siteStats.js";
import { useParams, Link } from "react-router-dom";
import { DOMAIN, BUSINESS_NAME } from "../data/siteData";
import { CHRISTMAS_CITIES, CHRISTMAS_INCLUDED, CHRISTMAS_STEPS, CHRISTMAS_BOOKING, CHRISTMAS_SHARED_FAQ } from "../data/christmasCities";
import SEOHead from "../components/SEOHead";
import { ReviewsSection } from "../components/ReviewMarquee";
import { PageHero, Facts, Split, RichText, Photo, Faq, Closing, Pills } from "../components/Kit";
import "../styles/birds.css";

export default function ChristmasCityPage({ onQuizOpen }) {
  const { slug } = useParams();
  const city = Object.hasOwn(CHRISTMAS_CITIES, slug) ? CHRISTMAS_CITIES[slug] : null;
  if (!city) return <NotFound />;

  const path = `/christmas-light-installation/${slug}`;
  const faq = [...city.faq, ...CHRISTMAS_SHARED_FAQ(city.name)];
  const otherCities = Object.entries(CHRISTMAS_CITIES).filter(([s]) => s !== slug);
  const [mainPhoto, ...morePhotos] = city.photos;
  const facts = [
    { value: "Palm Desert", label: "Where our shop and crews are based" },
    { value: `${STATS.reviews}+`, label: "Five-star Google reviews" },
    { value: "Included", label: "Lights, installation, takedown and storage" },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": `Christmas Light Installation in ${city.name}, CA`,
        "serviceType": "Christmas light installation",
        "description": city.metaDescription,
        "url": `${DOMAIN}${path}`,
        "provider": { "@type": "HomeAndConstructionBusiness", "@id": `${DOMAIN}/#business`, "name": BUSINESS_NAME, "telephone": "+1-760-299-5187" },
        "areaServed": { "@type": "City", "name": city.name, "containedInPlace": { "@type": "State", "name": "California" } },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
          { "@type": "ListItem", "position": 2, "name": "Christmas & Holiday Lights", "item": `${DOMAIN}/services/holiday-lighting` },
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
    <main className={`xmas-page ${slug}`}>
      <SEOHead title={`Christmas Light Installation ${city.name}, CA | Peace`} description={city.metaDescription} path={path} schema={schema} />

      <PageHero
        crumbs={[["Home", "/"], ["Christmas & Holiday Lights", "/services/holiday-lighting"], [city.name]]}
        eyebrow={<>{city.name}, California</>}
        title={`Christmas Light Installation in ${city.name}`}
        sub={city.heroSubtext}
        img={{ src: mainPhoto.src, alt: mainPhoto.alt, position: mainPhoto.position }}
        onQuizOpen={onQuizOpen}
      />
      <Facts items={facts} />

      <Split title={`Christmas Lights That Suit ${city.name} Homes`} tone="navy"><RichText text={city.intro} /></Split>

      <section className="split ideas">
        <h2>What to Light on Your {city.name} Home</h2>
        <div className="body"><RichText text={city.ideas} /></div>
      </section>

      <section className="gallery">
        <div className="shots">{morePhotos.map(p => <Photo key={p.src} src={p.src} alt={p.alt} caption={p.caption} w={1200} h={800} />)}</div>
        <p>Real Peace installs from around the Coachella Valley.</p>
      </section>

      <Split title="What's Included" tone="white"><RichText text={CHRISTMAS_INCLUDED} /></Split>

      <section className="split works">
        <h2>How It Works</h2>
        <ol className="body steps count-up">
          {CHRISTMAS_STEPS.map(step => <li key={step.title}><span><strong>{step.title}.</strong> {step.text}</span></li>)}
        </ol>
      </section>

      <Split title={`When to Book Christmas Lights in ${city.name}`} tone="navy">
        <RichText text={city.timing} />
        <RichText text={CHRISTMAS_BOOKING} />
      </Split>

      <ReviewsSection topic="christmas" heading="What Homeowners Across the Valley Say" />

      <Split title={`${city.name} Neighborhoods We Serve`}>
        <p>We install in {city.neighborhoods}, and every other part of {city.name}.</p>
        <p>
          Getting the house ready for guests? We also do <Link to={`/window-cleaning/${slug}`}>window cleaning in {city.name}</Link>{" "}
          and <Link to={`/areas/${slug}`}>solar panel cleaning in {city.name}</Link>. For the rest of the valley, see{" "}
          <Link to="/services/holiday-lighting">Christmas and holiday lights</Link>.
        </p>
      </Split>

      {/* FAQ schema is in the page schema above */}
      <Faq title={`${city.name} Christmas Light FAQ`} items={faq} />
      <Closing title={<>Ready for Christmas Lights in {city.name}?</>} onQuizOpen={onQuizOpen}>
        Get a quick and easy quote, any time of year. {STATS.families}+ families served. {STATS.reviews}+ five-star reviews.
      </Closing>
      <Pills title="Christmas Lights in Other Cities" items={otherCities.map(([s, a]) => ({ to: `/christmas-light-installation/${s}`, name: a.name }))} />
    </main>
  );
}

function NotFound() {
  return (
    <header className="hero inner"><div className="txt"><h1>404</h1><p>Page not found.</p><Link className="btn line" to="/">Back to Home</Link></div></header>
  );
}
