/*
  Window cleaning city pages: /window-cleaning/<city slug>.
  One page per city in AREAS. Each page owns the search "window cleaning <city>", while
  /areas/<city> stays the city hub (solar, bird proofing, everything we do there).

  Job counts are real: completed HCP jobs with window cleaning in the description, by service
  address city, June 2025 – Dec 14, 2026 (rounded down). Plan visits logged as "Visit #N" aren't
  counted, so these are floors. The numbers live in siteStats.js, refreshed by scripts/site_stats.py.
*/

import { STATS } from "./siteStats.js";

export const WINDOW_CITIES = {
  "palm-springs": {
    stat: { value: `${STATS.windows["palm-springs"]}+`, label: "Window cleanings completed in Palm Springs" },
    metaDescription: `Window cleaning in Palm Springs, CA, from mid-century glass walls to clerestories. ${STATS.windows["palm-springs"]}+ Palm Springs window cleanings done, ${STATS.reviews}+ five-star reviews. Inside and out, streak-free guaranteed.`,
    heroSubtext: "Palm Springs is our busiest city for windows. Mid-century glass walls, clerestories and sliders that face straight into the wind: we clean them inside and out, and we come back if you find a single streak.",
    intro: `More of our window cleanings happen in Palm Springs than anywhere else in the valley. That isn't an accident. Palm Springs homes are built around glass: the floor-to-ceiling walls of the Alexander houses in Twin Palms, the clerestory strips in Racquet Club Estates, the big sliders that open the living room onto the pool in Deepwell and Tahquitz River Estates. When that glass is dirty, the whole house feels it.

The north end of town sits closest to the San Gorgonio Pass, and on a windy afternoon you can watch the sand move. It settles into the corners of every pane and the bottom of every track. Down in the south end and the Indian Canyons, the wind is softer, but the mountain shadow and the sprinklers leave their own film. Our crews see both every week, and we clean for the street you live on, not a generic desert house.`,
    localChallenges: `**Wind-driven sand.** North Palm Springs and the neighborhoods off Indian Canyon and Vista Chino catch the most wind in the city. Sand sticks to glass that's been wet by sprinklers or dew, and it builds up fast between cleans.

**Sprinkler overspray.** Lawns and lush yards around Old Las Palmas and the Movie Colony mean hard water lands on the lower panes. Left for months, those spots get harder to remove.

**Big, hard-to-reach glass.** Clerestory windows, second-story glass and tall slider walls are standard here. We bring the poles and ladders to reach them safely and clean them the same way we clean the easy ones.`,
    timing: `Most Palm Springs homeowners get their windows cleaned before the season starts, in October or November, so the house looks right when guests and family arrive. A second clean in spring, after the windy months, is the other common time. If you rent your home during Modernism Week or the winter season, booking a clean a few days before your first guests arrive is the easy win. Our quarterly plan handles all of that automatically.`,
    neighborhoods: "Movie Colony, Old Las Palmas, Vista Las Palmas, Twin Palms, Deepwell Estates, Tahquitz River Estates, Racquet Club Estates, Indian Canyons, Sunrise Park, Ruth Hardy Park area, Warm Sands, Little Tuscany",
    faq: [
      { q: "Can you clean clerestory and high windows on mid-century homes in Palm Springs?", a: "Yes. Clerestories, glass walls and second-story windows are a normal part of our Palm Springs work. We bring the right poles and ladders and clean them with the same care as the ground-floor glass." },
      { q: "Do you clean vacation rentals in Palm Springs between guests?", a: "Yes. Many of our Palm Springs customers are rental owners. Tell us your check-in dates and we'll schedule around them, or put the home on a plan so it's cleaned on a set schedule." },
      { q: "How often should windows be cleaned in North Palm Springs?", a: "Homes near the wind corridor usually look best with quarterly cleaning. Our Quarterly Pro Package saves 20% on every clean and includes unlimited rain insurance, so a dusty storm doesn't undo your clean." },
    ],
  },

  "palm-desert": {
    stat: { value: `${STATS.windows["palm-desert"]}+`, label: "Window cleanings completed in Palm Desert" },
    metaDescription: `Window cleaning in Palm Desert, CA, from a team based right here in Palm Desert. ${STATS.windows["palm-desert"]}+ local window cleanings done, ${STATS.reviews}+ five-star reviews. Inside and out, streak-free guaranteed.`,
    heroSubtext: "Our shop is in Palm Desert, so our crews are in your neighborhood every week. We clean windows inside and out, screens and tracks included with the interior, and we come back if you find a single streak.",
    intro: `Peace is based in Palm Desert. Our shop is on Sego Lane, our trucks roll out from here every morning, and Palm Desert is one of the cities where we clean the most windows. When you book with us, you're booking a local crew that can usually find a day that works for you.

Palm Desert has two very different kinds of homes when it comes to glass. North of Frank Sinatra and up toward the freeway, the newer communities get more wind and more dust off the open desert. In the older neighborhoods south of Fred Waring, from Silver Spur to the streets around El Paseo, homes deal more with sprinkler overspray, shade and the fine dust that settles on calm days. We see both every week and clean for the home in front of us.`,
    localChallenges: `**Golf course and sprinkler water.** Many Palm Desert homes sit on a fairway or a green, and the sprinklers hit the lower panes most nights. Our valley water is hard, so those drops leave white spots that build up over time.

**Dust from the north side.** Homes near the I-10 and the open land around it see more blowing dust, especially in spring. It settles in screens and slider tracks as much as on the glass.

**Big view windows.** South Palm Desert homes face the Santa Rosa Mountains with large panes built for the view. We clean every one of them inside and out, frames and sills included.`,
    timing: `Palm Desert's season starts when the snowbirds come back in October and November, and that's when most homeowners book. If you're seasonal, we can clean before you arrive so the house is ready on day one. Full-time residents often add a spring clean after the windy months. With El Niño bringing more rain this winter, our quarterly plan's unlimited rain insurance is the simplest way to keep the glass clear all season.`,
    neighborhoods: "Palm Desert Country Club, South Palm Desert, Silver Spur Ranch, Sun City Palm Desert, Desert Willow, The Lakes, Ironwood, Bighorn, Indian Ridge, University Park, Portola area, El Paseo",
    faq: [
      { q: "Are you a local Palm Desert window cleaning company?", a: "Yes. Peace is based in Palm Desert, with our shop on Sego Lane. Our crews work in Palm Desert neighborhoods every week, which makes it easier to find a day that fits your schedule." },
      { q: "Can you clean my windows before I get back for the season?", a: "Yes. Many Palm Desert customers are snowbirds. Tell us when you're arriving and we'll clean before you get here, or put the home on a plan so it's done on a set schedule while you're away." },
      { q: "Do you remove sprinkler spots from windows in golf communities?", a: "Our purified water and squeegee methods handle normal sprinkler spotting. Heavy, long-standing hard water buildup can take extra restoration work, and we'll tell you what to expect before we start." },
    ],
  },

  "rancho-mirage": {
    stat: { value: `${STATS.windows["rancho-mirage"]}+`, label: "Window cleanings completed in Rancho Mirage" },
    metaDescription: `Window cleaning in Rancho Mirage, CA, for view homes, country clubs and estates. ${STATS.windows["rancho-mirage"]}+ Rancho Mirage window cleanings done, ${STATS.reviews}+ five-star reviews. Inside and out, streak-free guaranteed.`,
    heroSubtext: "Rancho Mirage homes are built for the view, and the view is only as good as the glass. We clean windows inside and out with care for your home, your floors and your schedule.",
    intro: `Rancho Mirage is one of our busiest window cities, and the homes explain why. Thunderbird Heights sits up on the hillside with glass facing the whole valley. Mission Hills, Morningside and Tamarisk wrap around fairways. The Springs and the other gated communities across town are full of homes with big sliders, atriums and courtyard glass. When the windows are clean, these homes look the way they were meant to.

Our Rancho Mirage customers expect a careful crew, and that's how we work. Many are seasonal residents who want their home looked after while they're away, so we're used to working with gate codes, house managers and set schedules.`,
    localChallenges: `**Golf course overspray.** Fairway homes in Mission Hills, Tamarisk and Morningside get sprinkler water on the lower glass most nights. Cleaned regularly, it comes right off. Left for a season, it starts to stick.

**Hillside dust and wind.** Homes in Thunderbird Heights and along the foothills catch the wind that comes over the ridge, which brings fine dust onto the upper panes.

**Large and specialty glass.** Floor-to-ceiling walls, atrium glass and tall entry windows are common. We clean them with the right reach tools rather than skipping the hard ones.`,
    timing: `Most Rancho Mirage homeowners book in the fall before the season and again in spring. Seasonal owners often like a clean right before they arrive and another before they close the house for summer. If you want the windows kept up without thinking about it, the quarterly plan schedules every visit for you and adds unlimited rain insurance.`,
    neighborhoods: "Thunderbird Heights, Mission Hills, Morningside, Tamarisk, The Springs, Rancho Mirage Country Club, Sunrise Country Club, Magnesia Falls Cove, Thunderbird Country Club",
    faq: [
      { q: "Do you work in gated communities in Rancho Mirage?", a: "Yes. Most of our Rancho Mirage work is inside gated communities and country clubs. Just give us the gate details when you book, and we'll handle the rest." },
      { q: "Can you clean my Rancho Mirage home while I'm away for the summer?", a: "Yes. Many customers leave a gate code or work through a house manager. We can clean before you leave, before you return, or on a set plan schedule." },
      { q: "Do you clean atrium and floor-to-ceiling glass?", a: "Yes. Atriums, window walls and tall entry glass are common in Rancho Mirage, and we bring the right reach tools to clean them inside and out." },
    ],
  },

  "la-quinta": {
    stat: { value: `${STATS.windows["la-quinta"]}+`, label: "Window cleanings completed in La Quinta" },
    metaDescription: `Window cleaning in La Quinta, CA, from PGA West to the Cove. ${STATS.windows["la-quinta"]}+ La Quinta window cleanings done, ${STATS.reviews}+ five-star reviews. Inside and out, screens and tracks, streak-free guaranteed.`,
    heroSubtext: "From PGA West to the Cove, La Quinta homes face the Santa Rosa Mountains. We clean the glass inside and out so you can actually see them.",
    intro: `La Quinta homes are built around the mountains. In the Cove, the Santa Rosas rise right behind the back wall. In PGA West, Tradition and Rancho La Quinta, homes look across fairways to the peaks. That's why so many La Quinta homes have big view windows and wide sliders, and why dirty glass is so noticeable here.

We clean windows all over La Quinta, from the older Cove homes off Avenida Bermudas to the newer communities along Madison and Jefferson. Many of our La Quinta customers are seasonal, and many are part-time residents who rent their homes during tournament and festival weeks. We work around all of it.`,
    localChallenges: `**Golf course water.** PGA West, La Quinta Country Club and the other golf communities water heavily. The overspray leaves mineral spots on lower panes that need regular cleaning to stay clear.

**Mountain dust and pollen.** Homes close to the Santa Rosas and the date and citrus groves see fine dust and pollen that dulls the glass faster than you'd expect.

**Wide sliders and tracks.** Large pocket and multi-panel sliders are common here. Sand collects in the tracks, so we clean them with every interior service.`,
    timing: `In La Quinta, fall is the busiest window season as owners return and get their homes ready. Spring is the second, before the summer heat and before a lot of homes close up. If you rent your home during big event weeks in the winter and spring, book a clean a few days before your guests arrive. A quarterly plan keeps it on schedule without the reminders.`,
    neighborhoods: "PGA West, La Quinta Cove, Tradition, The Citrus, La Quinta Country Club, Rancho La Quinta, Laguna de la Paz, Duna La Quinta, Old Town La Quinta, Andalusia",
    faq: [
      { q: "Do you clean windows in PGA West and other La Quinta golf communities?", a: "Yes. PGA West, Tradition, Rancho La Quinta and La Quinta Country Club are all regular stops for us. Share your gate details when you book." },
      { q: "Do you clean sliding door tracks in La Quinta homes?", a: "Yes. Slider tracks, sills and screens are included with interior window cleaning. Sand builds up in La Quinta tracks quickly, so customers notice the difference right away." },
      { q: "Can you clean before my rental guests arrive?", a: "Yes. Give us your check-in date and we'll schedule the clean a few days ahead, or set the home on a plan so it's always ready." },
    ],
  },

  "cathedral-city": {
    stat: { value: `${STATS.windows["cathedral-city"]}+`, label: "Window cleanings completed in Cathedral City" },
    metaDescription: `Window cleaning in Cathedral City, CA, for homes from Cathedral Canyon to Rio Vista. ${STATS.windows["cathedral-city"]}+ Cathedral City window cleanings done, ${STATS.reviews}+ five-star reviews. Streak-free guaranteed.`,
    heroSubtext: "Cathedral City sits right between the wind of Palm Springs and the golf courses of Rancho Mirage, and its windows get a bit of both. We clean them inside and out, streak-free.",
    intro: `Cathedral City is in the middle of the valley in every sense. The north side, up toward Rio Vista and Vista del Monte, catches the same wind that blows through north Palm Springs. The south side, around Cathedral Canyon, Desert Princess and the cove, has more golf and more sprinklers. Our crews clean windows on both sides of town and see the difference in the glass.

Many Cathedral City homes are single-story with big front windows and sliders to the yard, which makes regular cleaning easy to keep up with. We also clean for families who just want the house to look right before the holidays, a party or a sale.`,
    localChallenges: `**Wind on the north side.** Homes north of Dinah Shore Drive get more blowing sand, which settles on the glass and in screens after every windy stretch.

**Sprinklers and golf water.** Cathedral Canyon and Desert Princess homes along the fairways get hard water spotting on the lower panes.

**Screens that trap dust.** Window screens catch dust before the glass does. We dust screens with every interior service, so the house looks clean from both sides.`,
    timing: `In Cathedral City, the most common times to book are the fall, before guests and the holidays, and the spring, after the windy months. If you're getting ready to sell or rent, a window clean is one of the simplest ways to make the house photograph better. A quarterly plan keeps the glass clear all year with no reminders needed.`,
    neighborhoods: "Cathedral Canyon, Desert Princess, Panorama, Dream Homes, Vista del Monte, Rio Vista, Cathedral City Cove, Date Palm Country Club",
    faq: [
      { q: "Do you clean windows on both sides of Cathedral City?", a: "Yes. We clean homes from Rio Vista and Vista del Monte on the north side down to Cathedral Canyon, Desert Princess and the cove." },
      { q: "Can you clean my windows before I sell or rent my Cathedral City home?", a: "Yes. Clean windows make a big difference in listing photos and showings. Tell us your photo or listing date and we'll schedule around it." },
      { q: "Is exterior-only window cleaning enough?", a: "For many homes, exterior cleaning between full cleans keeps things looking great. Most customers add the interior, with screens and tracks, once or twice a year." },
    ],
  },

  "indio": {
    stat: { value: `${STATS.windows["indio"]}+`, label: "Window cleanings completed in Indio" },
    metaDescription: `Window cleaning in Indio, CA, from Shadow Hills to Terra Lago. ${STATS.windows["indio"]}+ Indio window cleanings done, ${STATS.reviews}+ five-star reviews. Inside and out, screens and tracks, streak-free guaranteed.`,
    heroSubtext: "Indio is growing fast, and so is our work there. We clean windows for newer homes and established neighborhoods alike, inside and out, streak-free.",
    intro: `Indio is one of the fastest-growing cities in the valley, and a lot of our Indio window work is in the newer communities: Shadow Hills, Sun City Shadow Hills, Terra Lago and the developments around them. New homes have their own window challenge. Construction dust from the lots next door keeps blowing in for years, and it lands on every pane.

We also clean in the established parts of Indio, from the golf communities at Indian Palms and Heritage Palms to the neighborhoods closer to downtown. Whatever the age of the house, the goal is the same: clear glass inside and out, clean screens and tracks, and nothing left behind.`,
    localChallenges: `**Construction dust.** Building is still going on around north Indio. Dust from graded lots settles on nearby homes long after they're finished.

**Open desert and wind.** Homes near the edges of town and the open land see more blowing sand, especially in spring.

**Heat on west-facing glass.** Afternoon sun bakes dirt and water spots onto west-facing windows. Regular cleaning keeps them from building up.`,
    timing: `Indio homeowners tend to book in the fall and in spring, and many like a clean before the festival months in April when family and guests come to town. If you rent your home during the festivals, schedule the clean a few days before check-in. Our quarterly plan takes care of the timing for you.`,
    neighborhoods: "Shadow Hills, Sun City Shadow Hills, Terra Lago, Indian Palms, Heritage Palms, North Indio, Downtown Indio",
    faq: [
      { q: "Do you clean windows on new-construction homes in Indio?", a: "Yes. Many of our Indio customers live in newer communities like Terra Lago and Shadow Hills, where construction dust keeps landing on the glass. Regular cleaning keeps it from building up." },
      { q: "Can you clean before festival season?", a: "Yes. A lot of Indio homes host family or rent to guests in April. Book a few weeks ahead, since spring fills up fast." },
      { q: "Do you clean screens and slider tracks?", a: "Yes. Screens are dusted and slider tracks are cleaned with every interior window cleaning." },
    ],
  },

  "indian-wells": {
    stat: { value: `${STATS.windows["indian-wells"]}+`, label: "Window cleanings completed in Indian Wells" },
    metaDescription: `Window cleaning in Indian Wells, CA, for estates and country club homes. ${STATS.windows["indian-wells"]}+ Indian Wells window cleanings done, ${STATS.reviews}+ five-star reviews. Careful crews, streak-free guaranteed.`,
    heroSubtext: "Indian Wells homes have some of the largest glass in the valley. We clean it carefully, inside and out, and we treat your home the way you would.",
    intro: `Indian Wells is a small city with big glass. Homes in The Vintage Club, Eldorado, Indian Wells Country Club and The Reserve are built around views of the mountains and the fairways, with window walls, tall entries and large sliders. These are homes where a streak shows, so we clean them with care and check our work before we leave.

Many of our Indian Wells customers are seasonal, and many keep their homes on a plan so the windows are always ready. We work with gate staff and house managers every week, and we treat every home with care.`,
    localChallenges: `**Golf course overspray.** Almost every Indian Wells community wraps around a course. Sprinkler water hits the lower glass most nights and leaves mineral spots if it's left too long.

**Very large panes.** Window walls and two-story entries need the right tools to clean safely. We bring them.

**Seasonal homes sitting closed.** Homes closed for the summer collect dust and spotting. A clean before you return is the easiest way to arrive to a house that feels ready.`,
    timing: `In Indian Wells, most homeowners book in the fall before the season and again in early spring before the BNP Paribas Open brings guests to town in March. Seasonal owners often schedule a clean right before they arrive. A quarterly plan keeps it on the calendar, with unlimited rain insurance included.`,
    neighborhoods: "The Vintage Club, Eldorado Country Club, Indian Wells Country Club, The Reserve, Toscana Country Club, Indian Wells Golf Resort area, Desert Horizons",
    faq: [
      { q: "Can you clean windows in Indian Wells gated communities?", a: "Yes. Most of our Indian Wells work is in gated country clubs. Share your gate details when you book and we'll coordinate with the front gate." },
      { q: "Can you clean before I arrive for the season or before the tennis tournament?", a: "Yes. Tell us your arrival date or when guests are coming, and we'll schedule the clean a few days ahead. March fills up, so book early." },
      { q: "Are you insured to work on high-end homes?", a: "Yes, we're fully insured. Our crews work carefully around your landscaping, finishes and furniture." },
    ],
  },

  "desert-hot-springs": {
    stat: { value: `${STATS.homes["desert-hot-springs"]}+`, label: "Desert Hot Springs homes served" },
    metaDescription: `Window cleaning in Desert Hot Springs, CA, where the wind never lets up. ${STATS.homes["desert-hot-springs"]}+ DHS homes served, ${STATS.reviews}+ five-star reviews. Inside and out, screens and tracks, streak-free guaranteed.`,
    heroSubtext: "Desert Hot Springs gets more wind than almost anywhere in the valley, and your windows show it. We clean them inside and out, screens and tracks included with the interior.",
    intro: `Desert Hot Springs sits on the north side of the valley, closer to the San Gorgonio Pass than any other city we serve. That means wind, and wind means sand on the glass. Homes up on Miracle Hill and around Mission Lakes have some of the best views in the desert, and some of the dustiest windows.

We've served more than 75 homes in Desert Hot Springs, mostly for solar panels, which take the same beating as the windows, and we clean the glass there too. If your windows look hazy a week after you clean them yourself, that's the wind, not you.`,
    localChallenges: `**Wind from the pass.** Desert Hot Springs gets strong, steady wind for much of the year. Sand settles on every pane and packs into screens and slider tracks.

**Hillside views.** Homes on Miracle Hill and the higher streets have big view windows that catch the most wind and the most sun.

**Dust in the screens.** Screens trap sand before it reaches the glass. Clean screens make a bigger difference here than anywhere else in the valley.`,
    timing: `In Desert Hot Springs, windows get dirty faster than in the rest of the valley, so many homeowners clean more often. Spring, after the windiest months, is the most popular time. A quarterly plan saves 20% on every clean and includes unlimited rain insurance, which matters when a dusty storm rolls through right after a clean.`,
    neighborhoods: "Miracle Hill, Mission Lakes, Desert Crest, Sky Valley, Two Bunch Palms area, Palm Drive corridor",
    faq: [
      { q: "Do you serve Desert Hot Springs for window cleaning?", a: "Yes. We've served more than 75 homes in Desert Hot Springs, and we clean windows across the city, from Mission Lakes to Miracle Hill and Sky Valley." },
      { q: "Why do my windows get dirty so fast in Desert Hot Springs?", a: "Desert Hot Springs is close to the San Gorgonio Pass, so it gets more wind than most of the valley. Blowing sand sticks to the glass, especially after dew or sprinklers. Regular cleaning is the only real fix." },
      { q: "Can you clean my solar panels and windows on the same visit?", a: "Yes. Many Desert Hot Springs customers bundle both. One visit, both done, and you save on our plans." },
    ],
  },

  "bermuda-dunes": {
    stat: { value: `${STATS.reviews}+`, label: "Five-star Google reviews across the valley" },
    metaDescription: `Window cleaning in Bermuda Dunes, CA, for country club and fairway homes. ${STATS.reviews}+ five-star reviews. Inside and out, screens and tracks, streak-free guaranteed. Get a quick quote.`,
    heroSubtext: "Bermuda Dunes is a short drive from our Palm Desert shop. We clean windows inside and out for country club homes and the neighborhoods around them.",
    intro: `Bermuda Dunes is a quiet community between Palm Desert and Indio, and it's a short drive from our shop on Sego Lane. Much of it is built around the Bermuda Dunes Country Club, where homes back onto the fairways and the sprinklers run most nights.

We clean windows in Bermuda Dunes for full-time residents and seasonal owners alike. Many homes here are single-story with big windows facing the course, which makes them easy to keep up on a plan.`,
    localChallenges: `**Fairway overspray.** Homes along the Bermuda Dunes Country Club course get sprinkler water on the lower glass. It leaves mineral spots that need regular cleaning.

**Airport-area dust.** The open land around the Bermuda Dunes airport and Washington Street lets dust blow in on windy days.

**Mature landscaping.** Older trees and shrubs mean more pollen and debris on screens and sills.`,
    timing: `Most Bermuda Dunes homeowners book in the fall, when seasonal residents come back, and again in spring. A quarterly plan keeps the windows on schedule and adds unlimited rain insurance.`,
    neighborhoods: "Bermuda Dunes Country Club, Washington Street corridor, Avenue 42 area, Country Club Drive area, Palm Desert border neighborhoods",
    faq: [
      { q: "Do you clean windows in Bermuda Dunes?", a: "Yes. Bermuda Dunes is a short drive from our Palm Desert shop, and we clean homes throughout the community, including the country club." },
      { q: "Do you clean both inside and outside?", a: "Yes. We offer exterior-only cleaning and full interior and exterior cleaning, with screens dusted and tracks cleaned on the interior service." },
      { q: "What if it rains right after my windows are cleaned?", a: "On our Quarterly Pro Package, rain insurance is unlimited: if rain dirties your windows between cleans, we come back and touch them up free." },
    ],
  },

  "coachella": {
    stat: { value: `${STATS.homes["coachella"]}+`, label: "Coachella homes served" },
    metaDescription: `Window cleaning in Coachella, CA, for newer homes and growing neighborhoods. ${STATS.reviews}+ five-star reviews across the valley. Inside and out, screens and tracks, streak-free guaranteed.`,
    heroSubtext: "Coachella is one of the newest parts of the valley, and its homes deal with construction dust and wind. We clean windows inside and out so the glass stays clear.",
    intro: `Coachella is the east end of the valley and one of its fastest-growing cities. Many homes are new, in developments that are still being built around them, and that means dust: graded lots, open fields and farm land all send fine dirt onto nearby windows.

We've served more than 25 homes in Coachella, mostly for solar panels, and we clean windows there too. If you're in a newer neighborhood and the glass never seems to stay clean, that's the construction and the open land around you.`,
    localChallenges: `**Construction dust.** New building around Coachella keeps sending dust onto finished homes nearby.

**Farm and open land.** Fields and open desert around the city mean more blowing dirt, especially in spring.

**Afternoon sun.** West-facing glass gets baked by the afternoon sun, which sets dust and water spots onto the glass.`,
    timing: `Spring, after the windy months, and fall are the most common times Coachella homeowners book. A quarterly plan keeps the glass clear all year and includes unlimited rain insurance.`,
    neighborhoods: "La Entrada, Avenue 50 corridor, Avenue 52 area, Bagdouma Park area, Downtown Coachella",
    faq: [
      { q: "Do you serve Coachella for window cleaning?", a: "Yes. We clean windows in Coachella and across the east valley. We've served more than 25 Coachella homes so far." },
      { q: "Can you clean windows on a new home?", a: "Yes. New homes often have construction dust, stickers and paint specks on the glass. Tell us when you book so we plan the right amount of time." },
      { q: "Can you clean my solar panels too?", a: "Yes. Many Coachella homes have solar, and we can clean both on the same visit." },
    ],
  },
};

// Same on every window city page (the service itself doesn't change by city).
export const WINDOW_INCLUDED = `**Exterior window cleaning.** Every outside pane, frames wiped down, cobwebs and debris cleared. This is the clean most homes get between full services.

**Interior and exterior.** Both sides of every window, frames and sills detailed, screens dusted and slider tracks cleaned. Most of our recurring customers add the inside whenever they feel it's needed.

**Our guarantee.** If you find a single streak, we come back and make it right, no questions asked.`;

export const WINDOW_SHARED_FAQ = (city) => [
  { q: `What if it rains right after my windows are cleaned in ${city}?`, a: "Our Quarterly Pro Package includes unlimited rain insurance: if rain dirties your windows between cleans, call us and we'll come back and touch them up free." },
  { q: `How do I get a window cleaning quote in ${city}?`, a: "Tap Get a Free Quote and answer a few quick questions, or call us at 760-299-5187. Most quotes are done the same day." },
];
