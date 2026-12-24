// Content for /christmas-light-installation/<slug>. Each city is written for its own homes and streets.
// No job counts per city (owner, 12/23/2026). Photos are Peace installs; never caption one as being in the page's city.

// Never use two photos of the same house on one page (owner, 12/23/2026). Same house: home + wreath, villa + palm, redWhite + estate.
const PHOTOS = {
  home: { src: "/images/christmas-lights/lights-home.jpg", position: "50% 20%", alt: "Warm white Christmas lights along a tile roofline with a lit wreath above the garage", caption: "Warm white roofline with a lit wreath over the garage" },
  wreath: { src: "/images/christmas-lights/lights-wreath.jpg", position: "85% 0%", alt: "Lit Christmas wreath with a red bow next to warm white lights on the edge of a tile roof", caption: "A lit wreath with a red bow, up close" },
  redWhite: { src: "/images/christmas-lights/red-white-roofline.jpg", position: "50% 100%", alt: "Home with red and white Christmas lights along every roofline and wrapped palm trunks", caption: "Red and white rooflines with wrapped palms" },
  estate: { src: "/images/christmas-lights/red-white-estate.jpg", position: "50% 88%", alt: "Wide single-story home with red and white Christmas lights along every roofline and wrapped palms across the front yard", caption: "Red and white rooflines with wrapped palms" },
  modernPool: { src: "/images/christmas-lights/modern-pool-home.jpg", position: "50% 30%", alt: "Modern home with warm white Christmas lights on two angled rooflines, a wrapped column and wrapped palms by the pool", caption: "Clean rooflines, a wrapped column and lit palms by the pool" },
  multicolor: { src: "/images/christmas-lights/multicolor-roofline.jpg", position: "50% 30%", alt: "Flat-roof modern home with multicolor Christmas lights along the roofline", caption: "Multicolor lights on a flat, modern roofline" },
  spanishTree: { src: "/images/christmas-lights/wrapped-olive-tree.jpg", position: "50% 50%", alt: "Olive tree wrapped in white lights in front of a tile-roof home covered in bougainvillea", caption: "A wrapped olive tree in front of a tile-roof home" },
  villa: { src: "/images/christmas-lights/wrapped-palms-villa.jpg", position: "50% 85%", alt: "Two palm trunks wrapped in white lights in front of an arched home entry at night", caption: "Two wrapped palms at the entry" },
  palm: { src: "/images/christmas-lights/lights-palm.jpg", position: "50% 10%", alt: "Peace installer wrapping a palm tree trunk with warm white mini lights at night", caption: "Wrapping a palm trunk by hand, row by row" },
  backyard: { src: "/images/site/christmas.jpg", alt: "White Christmas lights along a tile roofline and around a tall palm trunk beside a backyard pool at night", caption: "Lit roofline and a wrapped palm by the pool" },
};

export const CHRISTMAS_CITIES = {
  "palm-springs": {
    name: "Palm Springs",
    metaDescription: "Christmas light installation in Palm Springs, CA, for mid-century rooflines, palms and pools. We provide the lights, install, take down and store them.",
    heroSubtext: "Clean lines for mid-century roofs, wrapped palms out front, and a glow around the pool. We bring the lights, put them up, take them down and store them.",
    photos: [PHOTOS.backyard, PHOTOS.modernPool, PHOTOS.multicolor],
    intro: `Palm Springs is the city where we've lit the most homes, and it has a style of its own. A lot of houses here are long, low and simple. In Twin Palms and Racquet Club Estates, the roof is the design: one flat line, or a wide angle over the carport. A single, straight run of lights along that edge can look better than a yard full of decorations.

Other streets ask for something softer. The Spanish-style homes around the Movie Colony and Old Las Palmas have tile, arches and courtyards, and many sit behind walls or tall hedges. There, the gate, the front walk and the tops of the palms are what people see from the street, so that's where we start.`,
    ideas: `**Flat and low rooflines.** We follow the front edge and keep the spacing even. On a plain roof, a sagging strand is the first thing you notice.

**Palms.** Wrapped trunks give a low house some height. Two or three by the entry are often enough.

**The pool side.** Many Palm Springs homes open to the back. If that's where you spend your evenings, we can light the palms, patio or cabana around the pool as well as the front.

**The windy end of town.** The north side catches the most wind. We plan the display with that in mind, and if a strand shifts during the season, we come back and fix it.`,
    timing: `In Palm Springs, the date often depends on who's coming. Some owners want the house lit before Thanksgiving guests arrive. Others only come out for the holidays and want it glowing when they pull in. If you rent your home out, send us the open days on your calendar and we'll look for a day between guests.`,
    neighborhoods: "Twin Palms, Racquet Club Estates, Deepwell Estates, the Movie Colony, Old Las Palmas, Vista Las Palmas, Tahquitz River Estates, Sunrise Park and Indian Canyons",
    faq: [
      { q: "Can you put Christmas lights on a flat mid-century roof?", a: "Yes. We run the lights along the front edge of the roof so they follow the shape of the house. We look at your roof edge first and tell you what will work before you decide." },
      { q: "Can you light my Palm Springs home before I arrive for the holidays?", a: "Yes. Tell us the date you're coming and how to get to the front yard and an outdoor outlet. For lights outside the house, you don't need to be home." },
      { q: "What if the wind moves my lights?", a: "Call us. If a strand shifts or a bulb goes out during the season, we come back and fix it." },
    ],
  },

  "palm-desert": {
    name: "Palm Desert",
    metaDescription: "Christmas light installation in Palm Desert, CA, by a local crew. Rooflines, palms, entries and storefronts. We install, take down and store the lights.",
    heroSubtext: "We're based here in Palm Desert. Our crew lights your roofline, trees and entry, then takes everything down in January and stores it until next year.",
    photos: [PHOTOS.home, PHOTOS.redWhite, PHOTOS.spanishTree],
    intro: `Our shop is on Sego Lane, so Palm Desert is home for us. It's also a city of very different houses, and the right display changes from one side of town to the other.

In Palm Desert Country Club, many homes are single-story and sit close to the street. One warm roofline and a pair of lit trees fill the whole view from the sidewalk. In Sun City Palm Desert, where the garage faces the street, the peak above it is a natural spot for a wreath. Up in South Palm Desert, where some houses sit farther back on bigger lots, lights on the trees and along the driveway side help the display reach the road.`,
    ideas: `**Tile roofs.** Many Palm Desert homes have clay or concrete tile. The lights follow the edge and the peaks, so the shape of the roof still shows at night.

**Garage and entry peaks.** When the garage is the biggest thing on the front of the house, we make it part of the design with a lit peak, a wreath or both.

**Desert trees.** Palo verde and olive trees have beautiful branches. Wrapping the trunk and main limbs shows that off, and it works well in yards with gravel and cactus instead of lawn.

**Shops and offices.** We light businesses too. Along El Paseo and the main roads, a lit front stands out when the sun sets early. Tell us your hours and we'll plan the work around your customers.`,
    timing: `Many Palm Desert homeowners come back in October and November, and they all start thinking about the holidays at the same time. If you know you want lights, pick your date before you head back to the desert. You can send us photos of the front of the house, and we can start planning while you're still away.`,
    neighborhoods: "Palm Desert Country Club, Sun City Palm Desert, South Palm Desert, Silver Spur Ranch, Desert Willow, The Lakes, Indian Ridge, University Park and the El Paseo area",
    faq: [
      { q: "Are you a local Palm Desert Christmas light company?", a: "Yes. Peace is based in Palm Desert, on Sego Lane. We also clean windows and solar panels here all year, so you can reach the same team in July as in December." },
      { q: "My community has rules about holiday lights. Can you work with that?", a: "Yes. Rules on colors, placement and dates are different in every community. Send us yours before we plan the display, and we'll design it to fit. If your HOA needs to approve it, start early." },
      { q: "Do you light businesses in Palm Desert?", a: "Yes. We light storefronts, offices, clubhouses and community entrances as well as homes. Ask for a quote and tell us which parts of the building you want lit." },
    ],
  },

  "la-quinta": {
    name: "La Quinta",
    metaDescription: "Christmas light installation in La Quinta, CA, from the Cove to PGA West. We provide the lights, install them, take them down in January and store them.",
    heroSubtext: "From small Spanish-style homes in the Cove to wide houses in PGA West, we light the parts of your home that people really see, and we handle every step.",
    photos: [PHOTOS.wreath, PHOTOS.spanishTree, PHOTOS.multicolor],
    intro: `La Quinta has a lot of what Christmas lights love: tile roofs, stucco arches and dark mountains right behind the house. Against the Santa Rosas at night, even a simple warm white roofline stands out.

The Cove is where a small display goes a long way. The lots are compact, the homes are mostly one story, and neighbors walk by in the evening. In PGA West, Rancho La Quinta and the other golf communities, homes are wider, with more than one roof peak and often a courtyard before the front door. Those need a plan, so the eye knows where to go.`,
    ideas: `**Scalloped tile edges.** Spanish tile has a wavy edge, and lights set evenly along it look warm and classic. It's the part of a La Quinta home we'd light first.

**Courtyards.** If guests pass through a gate and a courtyard, the lights shouldn't stop at the street. Columns, bushes and a small tree inside make the walk to the door feel special.

**More than one roofline.** On a wide home, lighting every edge can look busy. We help you choose the peaks that matter and leave the rest dark.

**The golf course side.** If your patio faces a fairway, that's a second front of the house. Wrapped palms or patio lights give you something to enjoy from inside, too.`,
    timing: `La Quinta calendars fill up in winter, with family in December and golf visitors after New Year's. If you rent your home for tournament weeks, tell us when you book. We'll plan the takedown around those dates so guests don't arrive to a crew in the driveway.`,
    neighborhoods: "the La Quinta Cove, PGA West, Rancho La Quinta, Tradition, The Citrus, La Quinta Country Club, Laguna de la Paz, Duna La Quinta, Andalusia and the Old Town area",
    faq: [
      { q: "Will Christmas lights work on my Spanish tile roof?", a: "Yes. Tile rooflines are some of the prettiest homes to light. We look at the edge of your roof first, then plan how the lights will run along it." },
      { q: "Do you install lights in gated La Quinta communities?", a: "Yes. Put us on your gate list for install day and again for takedown. If your HOA has rules about when lights can go up or how they look, send them to us before we start." },
      { q: "I have a small home in the Cove. Is it worth lighting?", a: "Yes. A short roofline and one or two trees can light up the whole front of a Cove home. We'll plan something that fits the house, and you choose how far to take it." },
    ],
  },

  "rancho-mirage": {
    name: "Rancho Mirage",
    metaDescription: "Christmas light installation in Rancho Mirage, CA, for country club homes and estates. Elegant design, install, takedown and storage, all handled for you.",
    heroSubtext: "Quiet, elegant lighting for country club homes and estates. We provide the lights, install them, keep them working, and take everything away in January.",
    photos: [PHOTOS.modernPool, PHOTOS.villa, PHOTOS.redWhite],
    intro: `In Rancho Mirage, less is often more. Homes here tend to be wide and low, with mature palms, long driveways and entries built to welcome people. Good Christmas lighting should make those features glow. It shouldn't cover them up.

The setting changes how we plan. Around Thunderbird Heights, homes sit on the hillside and can be seen from below, so a clean roofline does the work. In The Springs, Mission Hills and Sunrise Country Club, neighbors and guests see your home from a quiet inner street, and the front door matters more than the roof.`,
    ideas: `**The entry first.** Tall entries, columns and double doors are what guests remember. We like to start the design at the front door and work outward.

**Rows of palms.** A line of palms along a drive looks grand when each trunk is wrapped to the same height. Matching matters more than how many you light.

**One color, done well.** Warm white suits stone, stucco and desert landscaping. If you love color, red and white along the roofline still looks classic.

**Patios and pool areas.** If you host in the back, we can light the trees around the patio or pool so dinner outside feels like part of the season.`,
    timing: `Plenty of Rancho Mirage homes are seasonal, and many owners have a house manager who opens the home in the fall. We're happy to work with that person on gate access, power and dates. If you're hosting, give us the date of your first party and we'll work back from there.`,
    neighborhoods: "Thunderbird Heights, Thunderbird Country Club, The Springs, Mission Hills, Morningside, Tamarisk, Sunrise Country Club, Rancho Mirage Country Club and Magnesia Falls Cove",
    faq: [
      { q: "Can you work with my house manager or property manager?", a: "Yes. Give us their name and number, and we'll set up access, install day and takedown with them. You can still approve the design yourself, wherever you are." },
      { q: "Does my country club need to approve Christmas lights?", a: "It depends on the community. Some set dates, colors or limits, and some don't. Check with your HOA before install day, and share the rules with us so the design fits them." },
      { q: "Can you keep the display simple and elegant?", a: "Yes. Tell us that when you ask for a quote. A warm white roofline, a lit wreath and a few wrapped palms are often all a Rancho Mirage home needs." },
    ],
  },

  "indian-wells": {
    name: "Indian Wells",
    metaDescription: "Christmas light installation in Indian Wells, CA, for country club homes and estates. We design, install, take down and store the lights. Get a free quote.",
    heroSubtext: "Long rooflines, tall palms and a front entry worth showing off. We design the lights for your Indian Wells home, install them, then take them down and store them.",
    photos: [PHOTOS.estate, PHOTOS.villa, PHOTOS.multicolor],
    intro: `Indian Wells homes give you a lot to work with. Many are wide, single-story houses with long rooflines, tall front doors and a yard full of palms. The size is the trick. A few strands get lost on a big house, so we look at the whole front of the home and decide what should stand out from the street.

Most of the city is gated clubs, and homes often have two good sides: the one your guests drive up to and the one facing the fairway. In The Vintage Club, Eldorado or Toscana, you may want both to glow. Tell us which side matters more to you and we'll start there.`,
    ideas: `**One long, straight roofline.** On a wide house, a clean line from end to end does more than a dozen decorations. We keep the bulbs evenly spaced the whole way across.

**The drive and the front door.** Palms wrapped along the driveway lead people in, and a lit wreath gives them somewhere to look when they arrive.

**The fairway side.** If your patio faces the course, a lit roofline and a wrapped tree or two make evenings out back feel like the holidays.

**Olive trees.** Their twisting trunks look beautiful wrapped, and they light up a front yard without touching the house.`,
    timing: `Many Indian Wells owners come back in the fall, and some only arrive the week of Thanksgiving. You don't have to be here for the install. We can agree on the design by phone, get gate access from you or your house manager, and have the lights on when you pull in.`,
    neighborhoods: "The Vintage Club, Eldorado Country Club, Indian Wells Country Club, The Reserve, Toscana Country Club and Desert Horizons",
    faq: [
      { q: "Can you install Christmas lights in Indian Wells gated communities?", a: "Yes. Give us your gate details when you book. Clubs and HOAs can have their own rules on dates and colors, so check with yours and share them with us before install day." },
      { q: "Can the lights be up before I get back to Indian Wells?", a: "Yes. Tell us your arrival date and we'll plan the install ahead of it. For lights outside the house, we only need gate access and a working outdoor outlet." },
      { q: "Can you light the back of the house as well as the front?", a: "Yes. We can light the patio, trees and roofline on the golf course side too. Ask for both sides in your quote and we'll price them separately, so you can choose." },
    ],
  },
};

export const CHRISTMAS_INCLUDED = `- **The lights.** We provide commercial-grade LED lights. You don't have to buy or untangle anything.
- **A design for your home.** Rooflines, palms and other trees, bushes, columns and wreaths, in the colors you like.
- **Installation.** Our trained, insured crew does all the ladder work and wires the lights to an automatic timer.
- **Fixes during the season.** If a bulb goes out or a strand shifts, we come back.
- **Takedown and storage.** We take everything down in January and store the lights until next year.`;

export const CHRISTMAS_STEPS = [
  { title: "Get a quote", text: "Tell us about your home and what you'd like to light. Photos of the front help." },
  { title: "Pick your look and date", text: "We agree on the design, the colors and the day we'll install." },
  { title: "We light it up", text: "Our crew brings the lights, does the ladder work and sets the timer." },
  { title: "We take it all away", text: "In January we take the lights down and store them for next season." },
];

export const CHRISTMAS_BOOKING = `We start installing in early November and take lights down in January. The best time to book is **by early October**, while there are still plenty of dates to choose from. Summer is a fine time to ask.

Already December? Call us, and we'll tell you if we still have an open day. If this season is full, we can plan next year's display with you.`;

export const CHRISTMAS_SHARED_FAQ = city => [
  { q: `How much does Christmas light installation cost in ${city}?`, a: "It depends on how much roofline you want to light, how many trees and how tall they are, and any extras such as wreaths. We'll give you a free quote for your home, with the lights, installation, takedown and storage included." },
  { q: "Can you install lights I already own?", a: "No. We only install the lights we provide, so we know how they'll look and can fix them during the season." },
];
