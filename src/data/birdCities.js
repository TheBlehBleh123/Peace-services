/*
  Bird proofing city pages: /bird-proofing/<city slug>.
  Each page owns "bird proofing <city>" and "pigeon control <city>". /services/bird-proofing owns the whole valley.

  Photos are from around the valley, not from the page's city, so captions never name a city.
*/

import { BIRD_GUARANTEE } from "./siteData.js";

const DIR = "/images/bird-proofing";
const PHOTOS = {
  problem: { src: `${DIR}/bird-problem.jpg`, w: 1600, h: 1066, position: "20% 22%", alt: "Pigeon droppings and feathers piled up under the edge of a solar panel on a roof", caption: "What we find under panels when pigeons move in." },
  mess: { src: `${DIR}/bird-mess.jpg`, w: 1080, h: 720, alt: "Two solar panels covered in dried bird droppings above a tile roof", caption: "What panels can look like after birds have settled in." },
  corner: { src: `${DIR}/mesh-panel-corner.jpg`, w: 900, h: 1200, alt: "Black bird mesh wrapped around the corner of a solar panel on a tile roof", caption: "A wrapped corner on a tile roof. The mesh follows the curve of the tile." },
  clean: { src: `${DIR}/mesh-clean-panels.jpg`, w: 900, h: 1200, alt: "Black bird mesh clipped along clean solar panels on a shingle roof", caption: "Mesh clipped to the panel edge on a shingle roof, with the panels cleaned." },
  run: { src: `${DIR}/mesh-long-run.jpg`, w: 900, h: 1200, alt: "Long run of black bird mesh closing the gap under solar panels on a shingle roof", caption: "One long side, closed from end to end." },
};

export const BIRD_CITIES = {
  "palm-desert": {
    name: "Palm Desert",
    metaDescription: "Solar panel bird proofing in Palm Desert, CA. We clear pigeon nests, clean the panels and seal the edges, no drilling. Local crew, free in-person estimate.",
    heroSubtext: "Pigeons under your panels in Palm Desert? Our shop is right here in town. We clear out the nests, clean the panels and close the gap so the birds can't get back under.",
    problem: `Palm Desert doesn't have one bird problem. It has two halves. Most of the pigeon trouble in our valley is on the northern side, and in Palm Desert that means the neighborhoods up toward Interstate 10, where homes sit closer to open land. Farther south, toward El Paseo and the foothills, we get fewer calls about birds under solar panels.

If you live on the north side, watch your neighbors' roofs as well as your own. Pigeons move easily from house to house. When one roof gets sealed, the birds look for the next shaded gap, and panels sitting a few inches above warm tile are just what they want.

Palm Desert also has many seasonal owners. **A quiet house is a good place to nest.** Birds can settle in over the summer and have a full nest built before anyone is home to hear them.`,
    signs: ["Cooing over a bedroom or the garage early in the morning", "Droppings on the patio or driveway, right below the panels", "Twigs in the gutter or on the walkway when you come back for the season", "Pigeons lined up on the ridge at the same time each evening"],
    install: `On many Palm Desert homes the panels sit on curved tile, so the bottom of the mesh has to be shaped around each tile. A straight strip would leave a row of small openings. In gated communities we can work with your gate instructions. If your HOA has rules about roof work, ask them first and we'll answer any questions they have about the mesh.`,
    cost: `Two Palm Desert homes with the same number of panels can need very different amounts of work. One long block of panels has less edge to seal than the same panels split over three parts of the roof. A home that sat empty all summer may also have more nesting to clear. That's why we look at the roof before we give you a number.`,
    neighborhoods: "University Park, Palm Desert Country Club, Desert Willow and the neighborhoods near Interstate 10",
    photos: [PHOTOS.problem, PHOTOS.mess, PHOTOS.corner],
    faq: [
      { q: "Are bird problems worse in north Palm Desert?", a: "In our experience, yes. Most of the bird calls we get come from the northern side of the valley. Homes in south Palm Desert can still have pigeons under the panels, so if you see the signs, have it checked." },
      { q: "Can you bird proof my Palm Desert home while I'm away?", a: "Often, yes. Let us know how to reach the roof and who to call at the property, and we'll talk through the plan with you by phone before we start." },
    ],
  },

  "desert-hot-springs": {
    name: "Desert Hot Springs",
    metaDescription: "Solar panel bird proofing in Desert Hot Springs, CA. Nests cleared, panels cleaned and every edge sealed with mesh that holds up to wind. Free in-person estimate.",
    heroSubtext: "In Desert Hot Springs, the space under your solar panels is one of the few spots out of the wind. Pigeons know it. We clear out the nests, clean up the mess and seal the edges.",
    problem: `Desert Hot Springs sits up on the north side of the valley, close to the San Gorgonio Pass. It's windy, it's open, and there isn't much shade. For a pigeon, a solar array is the best address on the block: a roof overhead, a low gap to hide in and shelter from the wind.

**Wind and nests make a messy pair.** Twigs and feathers work loose and end up in the yard or the gutter. Blowing sand settles into whatever is still packed under the panels, so an old nest turns into a dense pile of sticks, droppings and dirt.

Many homes here have open desert beside them or an empty lot down the street. You can keep a spotless yard and still have birds. It isn't something you did. It's where the panels are.`,
    signs: ["Sticks and feathers in the yard after a windy night", "Scratching under the panels when the wind drops", "White streaks down the tile or the stucco below the array", "Pigeons tucked along the sheltered side of the panels"],
    install: `Wind decides how we do the job here. Mesh that is loose will rattle, and mesh that lifts will let birds in. We clip it tight along the panel frame, overlap the pieces and pay extra attention to the corners on the side that faces the wind. Sand and old nesting come out first, because mesh over a pile of debris won't sit right.`,
    cost: `In Desert Hot Springs, cleanup is often the part that changes the price. Birds that have been there for a few seasons leave a lot more to remove than a pair that moved in last month. The slope and height of the roof matter too, along with how many separate groups of panels you have.`,
    neighborhoods: "Mission Lakes, Miracle Hill, Desert Crest and the streets off Palm Drive",
    photos: [PHOTOS.problem, PHOTOS.mess, PHOTOS.run],
    faq: [
      { q: "Will bird mesh stay on in Desert Hot Springs wind?", a: "It's made for this climate and clipped to the panel frames all the way around. We install it tight, so the wind has less to grab. After a very rough storm, a quick look from the ground is enough. If you see anything loose, call us." },
      { q: "The birds left. Do I still need the mesh?", a: "If the gap is open, birds can come back or new ones can move in. The old nest should come out either way, since sand and droppings keep building up around it." },
    ],
  },

  "thousand-palms": {
    name: "Thousand Palms",
    metaDescription: "Solar panel bird proofing in Thousand Palms, CA. We remove pigeon nests, clean the panels and seal the gap with mesh, no drilling. Free in-person estimate.",
    heroSubtext: "Thousand Palms has open desert on its doorstep and plenty of birds looking for shade. If they've picked your solar panels, we'll clear them out and close the gap.",
    problem: `Thousand Palms is a small community north of Interstate 10, with sand and open desert around much of it. That's part of why people like it here. It also means that a row of solar panels can be some of the best shade a pigeon will find for a long way.

Birds need three things: shade, a safe place to sit and something to build with. Panels give them the first two. Palm trees, desert brush and yard clippings take care of the third. **Once a pair has raised young under your panels, expect them to use the same spot again.**

The homes here vary a lot, from newer tile-roof houses to manufactured homes with a lower roof. On a low roof the noise can seem closer, and droppings land nearer to doors, carports and patios.`,
    signs: ["Palm fiber, twigs or feathers sticking out below the panel edge", "Droppings on a carport, a parked car or the front step", "Birds flying to the same corner of the roof all day", "Cooing you can hear through the ceiling"],
    install: `A lower or lighter roof needs its own plan, so we look at how the panels are mounted and where it's safe to work before we schedule anything. The idea stays the same on any roof: get everything out from underneath, clean the panels, then fit the mesh to the shape of the roof. On shingle it lies flat. On tile we shape it around each curve.`,
    cost: `The length of edge around your panels is the starting point. After that, it's about how easy the roof is to work on and how much the birds have left behind. A small single row on a one-story home is a much simpler job than panels on several roof sections. We'll walk you through it at the estimate.`,
    neighborhoods: "Tri-Palms Estates, Ivey Ranch and the neighborhoods around Ramon Road",
    photos: [PHOTOS.problem, PHOTOS.mess, PHOTOS.clean],
    faq: [
      { q: "Do you come out to Thousand Palms for bird proofing?", a: "Yes. Thousand Palms is a short drive from our Palm Desert shop. We come to the house, look at the panels and give you a free estimate in person." },
      { q: "Can you bird proof panels on a manufactured home?", a: "Tell us when you call, and we'll check the roof and the panel mounts at the estimate. If the roof isn't right for the work, we'll say so before you spend anything." },
    ],
  },

  "indio": {
    name: "Indio",
    metaDescription: "Solar panel bird proofing in Indio, CA, from Shadow Hills to Terra Lago. Pigeon nests cleared, panels cleaned, edges sealed with mesh. Free in-person estimate.",
    heroSubtext: "Indio has block after block of solar, and pigeons have noticed. We remove the nests, clean the panels and seal the edges, so your roof stops being the neighborhood hangout.",
    problem: `Take a slow drive through one of north Indio's newer neighborhoods and look up. Tile roof, solar panels, tile roof, solar panels. For pigeons, that's a whole street of ready-made shelters, and a flock can spread from one house to the next.

**The homes are close together, so the problem is shared.** Your neighbor may have the nest while you get the droppings, or the other way around. If birds have been cleared from a house nearby, it's worth checking your own panels that week.

Older parts of Indio have a different setup. There are mature trees and date palms, and solar was often added to the house years after it was built. Birds may already have favorite spots on the block, and the new panels simply give them a better one.`,
    signs: ["The same few pigeons on your roof every morning and evening", "Droppings on the side yard or on the neighbor's wall", "Bits of dry palm and twigs along the tile below the panels", "Panels that are dirty again soon after a cleaning"],
    install: `Many Indio homes have two stories and tall tile, with panels on more than one side of the roof. We treat each group of panels as its own job: clear it, clean it, then seal all four sides. Leave one side open and the birds will find it. Tile corners take the most time, because the mesh has to be cut and folded to fit.`,
    cost: `Look at your roof from the street and count the groups of panels. Three small groups usually have more edge to seal than one big rectangle, even with the same number of panels. A second story and heavy nesting add time as well. We measure it in person, so the estimate fits your roof and not an average one.`,
    neighborhoods: "Shadow Hills, Sun City Shadow Hills, Terra Lago, Indian Palms, Heritage Palms and downtown Indio",
    photos: [PHOTOS.problem, PHOTOS.mess, PHOTOS.corner],
    faq: [
      { q: "My neighbor in Indio has pigeons. Should I do something now?", a: "Have a look at your own roof first. If birds are landing on your panels or you see twigs along the edge, call us for a free estimate. Sealing the panels before a nest is built means less to clean out." },
      { q: "Can you bird proof a two-story home in Indio?", a: "Yes. Two-story homes with tile roofs are a normal part of this work. We'll check the access and the roof at the estimate." },
    ],
  },

  "coachella": {
    name: "Coachella",
    metaDescription: "Solar panel bird proofing in Coachella, CA, for newer homes near fields and open land. Pigeon nests out, panels cleaned, edges sealed. Free in-person estimate.",
    heroSubtext: "Coachella homes sit close to fields, groves and open land, and birds go where the food is. When they start sleeping under your solar panels, we can put a stop to it.",
    problem: `Coachella is farm country and a growing city at the same time. There are fields and date groves close to neighborhoods full of new roofs. **Birds feed in one place and rest in the other.** The shade under a solar panel, a short flight from a field, is an easy choice.

A lot of the homes here are newer, too. California has required solar on most new homes since 2020, so many owners got their panels with the house and never picked the system themselves. Often nobody mentioned the gap underneath or what might move into it.

It tends to start small. Two birds, then a nest, then a family that treats your roof as home. By the time the driveway needs rinsing every weekend, there's usually a good pile of twigs up there.`,
    signs: ["Droppings on the driveway or on the cars parked in it", "Pigeons flying in from the fields toward sunset", "Straw, stems and feathers along the edge of the roof", "Young birds calling from under the panels in spring"],
    install: `On a newer home, the first question is usually about the solar system itself. We don't drill into the panels or the roof. The mesh is held by clips on the panel frame. If your panels are leased or still covered by the builder or the solar company, have that paperwork handy and check with them if you're unsure. We're glad to explain exactly how the mesh goes on.`,
    cost: `Newer homes often have a neat, simple block of panels, and that keeps the measuring easy. What we can't see from the street is how much is underneath. A few loose twigs take minutes. Several nests in a row, stuck together with droppings, take a good part of the visit. We check both before we quote.`,
    neighborhoods: "the Avenue 50 and Avenue 52 areas, the streets around Bagdouma Park and downtown Coachella",
    photos: [PHOTOS.problem, PHOTOS.mess, PHOTOS.run],
    faq: [
      { q: "My Coachella home is new. Can birds really be a problem already?", a: "Yes. Birds don't care how old the roof is. They need shade and a gap to get into, and new solar panels offer both from the first day." },
      { q: "My solar panels are leased. Can I still add bird mesh?", a: "Check your lease or ask the solar company first, since they own the panels. Our mesh clips on without drilling, and we can tell you how it's attached so you have an answer for them." },
    ],
  },

  "cathedral-city": {
    name: "Cathedral City",
    metaDescription: "Solar panel bird proofing in Cathedral City, CA, from Rio Vista to the Cove. We clear pigeon nests, clean the panels and seal every edge. Free in-person estimate.",
    heroSubtext: "Cathedral City roofs come in all shapes, and pigeons can find a way under the panels on any of them. We clear the nests, clean up and seal the edges to fit your roof.",
    problem: `Cathedral City stretches from the foot of the mountains in the south to the open desert in the north, and the bird problem changes along the way. North of town and around the Whitewater wash, there's more open ground and more wind, so birds look for cover. That's the side where we'd expect the most trouble.

In the middle and the south, the houses are the reason. **Cathedral City has homes from many different decades**, with tile, shingle and flatter roofs, sometimes on the same street. Solar that was added later may sit higher on one roof than on the next, and a taller gap is an easier way in.

The noise is what gets most people. Single-story homes put you right under the birds, and pigeons start early.`,
    signs: ["Cooing or footsteps above the bedroom at sunrise", "Droppings on the patio cover, the pool deck or the outdoor furniture", "Nesting that shows under the panels on a flatter roof", "Birds that fly off when you clap, then come right back"],
    install: `The roof under the panels tells us how to fit the mesh. On shingle or a flatter roof, it runs down and lies flat against the surface. On curved tile, it's shaped row by row. Tilted panels on a flat roof can have a much taller opening at the back than at the front, so we measure every side instead of cutting one size.`,
    cost: `For most Cathedral City homes, it comes down to three things: how many feet of edge there are, how tall the gap is and how long the birds have been there. A tall gap at the back of tilted panels takes more mesh. Droppings baked on by a summer of sun take more cleaning. We'll show you what we found and explain the number.`,
    neighborhoods: "Rio Vista, Panorama, Vista del Monte, Dream Homes, Cathedral Canyon and the Cathedral City Cove",
    photos: [PHOTOS.problem, PHOTOS.mess, PHOTOS.clean],
    faq: [
      { q: "Can you bird proof solar panels on a flat roof in Cathedral City?", a: "Usually, yes. Panels on a flat roof are often tilted, so one side has a taller gap. We measure each side at the estimate and tell you how we'd close it." },
      { q: "Will scaring the pigeons away work?", a: "It rarely lasts. Pigeons get used to noise and movement, and they return to a spot where they've nested. Closing the gap takes the spot away." },
    ],
  },
};

// Same on every bird city page (the service itself doesn't change by city).
export const BIRD_STEPS = [
  { title: "Clean out", text: "We remove the nests, droppings and debris from under the panels." },
  { title: "Clean up", text: "We clean the panels and the roof around them." },
  { title: "Seal", text: "We fit coated steel mesh around the full edge and hold it with clips on the panels. No drilling into the roof or the panels." },
];

export const BIRD_SHARED_FAQ = (city) => [
  { q: `How much does bird proofing cost in ${city}?`, a: "It depends on the length of edge around your panels, the roof and how much nesting has to come out. Estimates are free and done in person, so the number fits your home." },
  { q: "Does bird proofing come with a guarantee?", a: `Yes, ${BIRD_GUARANTEE}. We'll go over what it covers at your estimate.` },
];
