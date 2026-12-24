// Which cities have their own page for each service, and where to link.
import { AREAS } from "./siteData.js";
import { WINDOW_CITIES } from "./windowCities.js";
import { BIRD_CITIES } from "./birdCities.js";
import { CHRISTMAS_CITIES } from "./christmasCities.js";

const named = cities => Object.entries(cities).map(([slug, c]) => ({ slug, name: c.name }));

export const CITY_PAGES = {
  "solar-panel-cleaning": { base: "/areas", cities: AREAS },
  "window-cleaning": { base: "/window-cleaning", cities: AREAS.filter(a => WINDOW_CITIES[a.slug]) },
  "bird-proofing": { base: "/bird-proofing", cities: named(BIRD_CITIES) },
  "holiday-lighting": { base: "/christmas-light-installation", cities: named(CHRISTMAS_CITIES) },
};

// The city's own page for a service when there is one, otherwise the service page.
export const cityLink = (service, city) => {
  const { base, cities } = CITY_PAGES[service];
  return cities.some(c => c.slug === city) ? `${base}/${city}` : `/services/${service}`;
};
