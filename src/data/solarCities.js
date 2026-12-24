/*
  Solar city pages: /areas/<city slug>. Each page owns the search "solar panel cleaning <city>".
  Windows, bird proofing and Christmas lights have their own pages; the service cards link to them.
*/

// Same on every solar city page (the service itself doesn't change by city).
export const SOLAR_PROCESS = `**We look first.** We check the array for damage, loose parts and signs of birds before any water goes on, and we tell you what we find.

**Purified water and a soft brush.** Our valley tap water is hard and dries into white spots. We use deionized water, which dries clear, with no harsh chemicals and no pressure washing.

**A last look.** We check every panel again before we leave. You don't need to be home, as long as we can reach the roof and the outside water.`;

export const SOLAR_CITIES = {
  "palm-desert": {
    metaDescription: "Solar panel cleaning in Palm Desert, CA, from a crew based right here on Sego Lane. Purified water, soft brushes and careful work on tile and flat roofs. Get a free quote.",
    heroSubtext: "Our shop is in Palm Desert, so this is home for our crews. We clean solar panels with purified water and soft brushes, on tile roofs, flat roofs and everything in between.",
    localContent: `Our trucks leave from Sego Lane in Palm Desert every working day, so a Palm Desert roof is never far out of the way.

The city has two kinds of solar homes. **Up north, toward the freeway,** communities like Sun City Palm Desert sit closer to open sand. When the wind comes across it, a fine tan layer settles over the whole array. Many of these homes have pitched tile roofs, where the panels sit just above the tile and the dirt collects along the lower edge of each row.

**South of Fred Waring,** the homes are older and the roofs are more mixed. Around Silver Spur and the streets off El Paseo you'll find flat and low-slope roofs. Panels there often lie at a shallow angle, so a light rain doesn't carry the dirt away. It moves it down to the bottom frame and leaves it there to dry. Mature trees add leaves and pollen on top.

Those two roofs need different care. On tile, it's about where we step. On a flat roof, it's about rinsing well enough that nothing dries along the frame. We plan the visit around the roof you have.`,
    neighborhoods: "Sun City Palm Desert, Palm Desert Country Club, Silver Spur Ranch, South Palm Desert, Desert Willow, The Lakes, Indian Ridge, Ironwood, Bighorn, University Park",
    customerTypes: "Full-time homeowners, snowbirds who want the panels looked after while they're away, and HOA communities with solar on shared buildings.",
    faq: [
      { q: "Are you based in Palm Desert?", a: "Yes. Our shop is on Sego Lane in Palm Desert and our crews start their day there. That makes it easier to find you a date, and to come back if something isn't right." },
      { q: "Can you clean panels on a flat roof in south Palm Desert?", a: "Yes. Flat and low-slope roofs are common in the older neighborhoods. Panels at a shallow angle hold dirt along the bottom frame, so we take extra care with the rinse there." },
      { q: "Can you clean my solar panels while I'm away for the summer?", a: "Yes. Leave us the gate details and make sure the outside water is on. We can clean without you there and let you know how the array looks." },
    ],
  },

  "palm-springs": {
    metaDescription: "Solar panel cleaning in Palm Springs, CA, for flat mid-century roofs and windy north end homes. Purified water, soft brushes, no pressure washing. Get a free quote.",
    heroSubtext: "Flat roofs, low panels and wind from the pass: Palm Springs is a tough place to keep solar clean. We do it with purified water, soft brushes and a careful crew.",
    localContent: `Palm Springs is one of our two busiest cities for solar, and the roofs here are different from the rest of the valley.

A lot of Palm Springs was built in the mid-century years, with long, low rooflines. In Twin Palms, Racquet Club Estates and Deepwell, the panels often sit on **flat or nearly flat roofs,** out of sight from the street. That keeps the look of the house, but it also means most owners never see how dirty the panels are. Panels lying almost flat don't shed dust well, and when a little rain falls, the muddy water pools along the frame and dries.

Then there's **the wind.** The north end of the city is close to the San Gorgonio Pass, and sand blows through often, most of all in spring. Farther south, near the Indian Canyons, the mountain blocks some of it, and the bigger job is palm debris, pollen and everyday dust.

We bring our own ladders and poles, walk flat roofs with care around the vents and seams, and rinse until the water runs clear off the frame. If your home is a rental, we can work between guests, since everything we do for the panels happens outside.`,
    neighborhoods: "Racquet Club Estates, Little Tuscany, Vista Las Palmas, Old Las Palmas, Movie Colony, Sunrise Park, Deepwell Estates, Tahquitz River Estates, Twin Palms, Indian Canyons",
    customerTypes: "Owners of mid-century and modern homes, vacation rental hosts, seasonal residents and small hotels.",
    faq: [
      { q: "Do you clean solar panels on flat mid-century roofs in Palm Springs?", a: "Yes. Flat roofs are a normal part of our work in Palm Springs. We watch our step around seams and vents, and we rinse well, because low panels hold dirty water along the frame." },
      { q: "Does the wind in north Palm Springs mean more frequent cleaning?", a: "Usually, yes. Homes near the pass collect sand faster than homes in the south end. Many do well with a cleaning every three months, while calmer streets can often go twice a year. We'll tell you what we see on your roof." },
      { q: "Can you clean the panels at my Palm Springs rental between guests?", a: "Yes. The work is all outside, so nobody has to let us in. Send us the days the house is empty and we'll plan around them." },
    ],
  },

  "cathedral-city": {
    metaDescription: "Solar panel cleaning in Cathedral City, CA, from Rio Vista to the Cove. Purified water, soft brushes and a full look at your array on every visit. Get a free quote.",
    heroSubtext: "From the windy north side to the hills of the Cove, we clean Cathedral City solar panels with purified water and soft brushes, and we check the array while we're up there.",
    localContent: `Cathedral City runs from the open desert near the freeway all the way up to the mountains, so where you live in town changes what lands on your panels.

**The north side** gets the sand. Rio Vista and the neighborhoods nearby are close to the Whitewater wash and open lots, and the wind that comes down from Palm Springs picks up plenty on the way. Some of these are two-story homes with tile roofs, and the panels are high enough that you can't tell from the driveway how dirty they are.

**The Cove, on the south side,** is a different place. The streets climb toward the hills, the homes are older, and there are more flat and low roofs. Panels there catch dust and leaves that sit until somebody rinses them off.

**Pigeons** are the other thing we look for in Cathedral City. The shaded gap under a solar array is a place they like to nest, and droppings on the glass block light and don't rinse away on their own. If we see birds or nesting while we're cleaning, we'll show you and explain your choices. Cleaning the glass is one job, and keeping birds from getting under it is another.`,
    neighborhoods: "Rio Vista, Vista del Monte, Panorama, Dream Homes, Desert Princess, Cathedral Canyon, Cathedral City Cove, Date Palm Country Club",
    customerTypes: "Families, longtime homeowners, people who just bought a home with solar already on it, and small businesses along Date Palm Drive.",
    faq: [
      { q: "Can you reach solar panels on a two-story home in Cathedral City?", a: "Yes. We clean both one-story and two-story homes. We bring the ladders, poles and hoses we need, and we're fully insured." },
      { q: "What if you find pigeons under my panels?", a: "We'll tell you and show you what we found. We also do bird proofing, where the nests are cleared and mesh closes the gap around the array. It's quoted on its own after we look at the roof." },
      { q: "I just bought a Cathedral City home with solar. Where do I start?", a: "Start with one cleaning. We'll look over the array, tell you how dirty it was, and suggest how often it needs to be done on your street." },
    ],
  },

  "desert-hot-springs": {
    metaDescription: "Solar panel cleaning in Desert Hot Springs, CA, where wind and sand hit roofs hardest. Purified water, soft brushes and a schedule that fits the wind. Get a free quote.",
    heroSubtext: "Few places in the valley get as much wind as Desert Hot Springs, and your panels take the sand that comes with it. We clean them with purified water and soft brushes, on a schedule that fits.",
    localContent: `If you live in Desert Hot Springs, you already know about the wind. The city sits on the north side of the valley, near the San Gorgonio Pass, higher than the towns on the valley floor. The same wind that turns the turbines west of town goes right over your roof.

It carries **sand,** and there's plenty of it to pick up. Many streets still have empty lots between the homes, and open desert begins where the pavement stops. Fine grit lands on the panels, morning dew wets it, the sun dries it, and the next windy day adds another layer. That's why we use lots of water before the brush touches the glass. We want the grit floated off, not rubbed around.

**Up around Miracle Hill and Mission Lakes,** homes have wide open views and very little to block a gust. Lower in town, the lots next door matter more than the hill does.

Birds are part of the story too. We do a lot of bird proofing here, and we often find pigeons in the same arrays we came to clean. When we're on your roof we look under the edges as well as over the top.

Most homes here need more than one cleaning a year. A set schedule works better than waiting until the panels look bad from the street.`,
    neighborhoods: "Mission Lakes, Miracle Hill, Desert Crest, the Two Bunch Palms area, the Palm Drive corridor, and nearby Sky Valley",
    customerTypes: "Full-time homeowners, retirees, families in newer homes, and owners of small spa hotels.",
    faq: [
      { q: "How often should solar panels be cleaned in Desert Hot Springs?", a: "More often than in calmer parts of the valley. Every three months is a good fit for most homes here because of the wind and open lots. If your street is sheltered, twice a year may be enough." },
      { q: "Should I wait until the windy season is over to clean my panels?", a: "You don't have to. Spring is the windiest stretch, but the dust from winter is already on the panels by then. A regular schedule keeps any one layer from building up too long." },
      { q: "Will sand scratch my panels when you clean them?", a: "We take care to prevent that. We wet and loosen the grit first, then use a soft brush made for this work with purified water running the whole time. We never dry scrub a panel." },
    ],
  },

  "rancho-mirage": {
    metaDescription: "Solar panel cleaning in Rancho Mirage, CA, for country club homes and hillside estates. Quiet, careful crews, purified water and soft brushes. Get a free quote.",
    heroSubtext: "Your panels should be looked after as well as the rest of the house. We clean solar in Rancho Mirage with purified water, soft brushes and a crew that respects your home.",
    localContent: `In Rancho Mirage, solar is usually hidden on purpose. In the country clubs, panels are often set behind a parapet wall or on the side of the roof the street can't see. It looks better that way. It also means dust can sit up there for a year without anybody noticing.

**In Tamarisk, Thunderbird and The Springs,** you'll find plenty of low rooflines. Panels at a gentle angle hold on to dust, and big old trees around the fairways drop leaves and pollen on them. **Up in Thunderbird Heights,** the homes climb the hillside, so getting to the roof takes planning. We work out the ladder spots and hose routes first so we stay out of your planting beds.

**The north end** is newer. Communities out toward the freeway, like Del Webb Rancho Mirage, sit closer to open sand, and their tile roofs see more wind than the older clubs do.

Much of our Rancho Mirage work is behind a gate. We're used to checking in with the guard, following community work hours and dealing with a house manager when the owner is away. We keep the hoses tidy, rinse down anything we splash, and leave the place the way we found it.`,
    neighborhoods: "Thunderbird Heights, Thunderbird Country Club, Tamarisk, The Springs, Mission Hills, Morningside, Sunrise Country Club, Rancho Mirage Country Club, Del Webb Rancho Mirage",
    customerTypes: "Country club homeowners, seasonal residents, retirees who don't want to think about the roof, and house and property managers.",
    faq: [
      { q: "Can you work with my gate or house manager in Rancho Mirage?", a: "Yes. Give us the gate details or your manager's number when you book. We'll check in, follow the community's work hours and report back to whoever you choose." },
      { q: "I can't see my panels from the ground. How do I know if they're dirty?", a: "That's common here, since many arrays sit behind a parapet. If they haven't been cleaned in the last six months, there's likely dust on them. We can look when we're out and tell you honestly." },
      { q: "Will you protect my landscaping while you clean?", a: "Yes. We plan where ladders and hoses go before we start, and keep them out of planting beds. The purified water we rinse with has no soap or harsh chemicals in it." },
    ],
  },

  "indio": {
    metaDescription: "Solar panel cleaning in Indio, CA, for newer tile roof homes and established neighborhoods. Purified water, soft brushes and careful footing. Get a free quote.",
    heroSubtext: "Indio has a lot of rooftop solar and a lot of dust. We clean your panels with purified water and soft brushes, and we watch our step on your tile.",
    localContent: `Indio sits toward the east end of the valley, a long way from the San Gorgonio Pass. The wind has crossed most of the valley floor by the time it gets here, and it brings what it picked up along the way. The strongest gusts are usually farther west. What Indio gets is **dust that hangs and settles.**

There's local dust as well. North of the freeway, around Shadow Hills and Terra Lago, homes are still going up. Graded lots send fine dirt onto finished roofs nearby. South and east, open ground and farm fields do the same.

**The roofs** are fairly alike in the newer neighborhoods: pitched concrete tile, with the panels mounted a few inches above it. California has required solar on most new homes since 2020, so whole streets have it. Tile can crack under a bad step, so we know where to put our weight and use poles to reach the rows we shouldn't walk to.

That gap between panel and tile is also where pigeons move in. Bird proofing is one of our most common jobs in Indio, so our crews know what an early nest looks like. Around Indian Palms and the older streets near downtown, the roofs vary more, and we look before we set a ladder.`,
    neighborhoods: "Shadow Hills, Sun City Shadow Hills, Terra Lago, Heritage Palms, Indian Palms, North Indio, Downtown Indio",
    customerTypes: "Owners of newer homes that came with solar, active adult communities, families, and hosts who rent their homes during festival season.",
    faq: [
      { q: "My Indio home is new. Do the solar panels need cleaning yet?", a: "Often, yes. If homes are still being built around you, dust from the lots starts settling right away. Age of the panels matters less than what's blowing around the street." },
      { q: "Will walking on my tile roof break it?", a: "Tile can crack if you step in the wrong spot, which is why we're careful about where our weight goes. Where it's better to stay off, we clean from the edge or a ladder with long poles." },
      { q: "Do you clean solar in Sun City Shadow Hills?", a: "Yes. We clean solar across north Indio, including Sun City Shadow Hills, Shadow Hills and Terra Lago. Let us know about any gate or community work hours when you book." },
    ],
  },

  "la-quinta": {
    metaDescription: "Solar panel cleaning in La Quinta, CA, from the Cove to PGA West. Purified water, soft brushes and careful work on tile roofs. Get a free quote.",
    heroSubtext: "Mountain dust, date groves and warm tile roofs: La Quinta panels have their own kind of dirty. We clean them gently with purified water and soft brushes.",
    localContent: `La Quinta is tucked against the Santa Rosa Mountains, which block some of the wind that hits the rest of the valley. That sounds like good news for solar, and in part it is. But calm air lets dust settle and stay put. With no hard gusts to announce it, **the layer builds slowly,** and most people don't notice until the panels have gone from black to brown.

**In the Cove,** homes sit close together on streets that climb toward the hills. Many are smaller, with modest arrays and roofs that are easy to get to. Dirt washes and trails begin right where the streets end, and that dust finds its way over.

**In PGA West, Tradition and The Citrus,** the roofs are bigger and more cut up. Clay and concrete tile, several ridges and arrays split into two or three groups are all common. Each group has to be reached on its own, so we ask about the layout before we send the crew.

**South and east of town,** there are still date groves and farm ground. Pollen and field dust are a bit sticky, and they need a soft brush as well as a rinse.

Plenty of our La Quinta customers are here only part of the year. The panels keep working all summer, so many of them have us come while they're gone.`,
    neighborhoods: "La Quinta Cove, PGA West, Tradition, The Citrus, La Quinta Country Club, Rancho La Quinta, Laguna de la Paz, Andalusia",
    customerTypes: "Cove residents, golf community homeowners, snowbirds and property managers who look after several homes.",
    faq: [
      { q: "My La Quinta home is sheltered from the wind. Do my panels still get dirty?", a: "Yes, just more quietly. Dust and pollen settle on calm days and stay there. Many sheltered homes do well with a cleaning twice a year." },
      { q: "Can you clean panels that are split across several parts of the roof?", a: "Yes. That's common on the larger homes in PGA West and Tradition. Tell us how many panels you have and where they sit, or we can look at the roof on a satellite map with you over the phone." },
      { q: "When should La Quinta snowbirds have their solar cleaned?", a: "Before you leave in spring is a good time, so the panels go into the long, sunny months clean. A second visit in fall clears off the summer dust before you're back." },
    ],
  },

  "indian-wells": {
    metaDescription: "Solar panel cleaning in Indian Wells, CA, for country club homes with large arrays and tile roofs. Careful, discreet crews and purified water. Get a free quote.",
    heroSubtext: "Large homes, large arrays and very little room for a careless step. We clean solar in Indian Wells quietly and carefully, with purified water and soft brushes.",
    localContent: `Indian Wells is a small city of large homes, and the solar tends to match. Arrays here can run long, wrap around ridges, or sit in two or three places on one roof. The work isn't hard because of the wind. It's **the size of the roof, the tile and the reach** that call for patience.

A big array gets dirty unevenly. The lower rows collect more, because every bit of dew and light rain carries dust down to them. Panels beside a tall palm or an olive tree get more debris than the ones in full sun. We clean the entire array rather than only the panels that look bad, and we go back over the lower rows before we finish.

**Inside the clubs,** such as Indian Wells Country Club, Eldorado and Desert Horizons, homes are close to the fairways and to each other. We keep our hoses out of the way of carts and neighbors, and we carry our own purified water setup, so nothing gets dragged through your house.

**Many homes sit empty for months.** Solar keeps running when nobody's there, and so does the dust. We can come while you're away and send word on what we found. If a panel looks cracked or something under the array seems wrong, you'll hear about it from us, not from next year's power bill.`,
    neighborhoods: "Indian Wells Country Club, Eldorado Country Club, The Vintage Club, The Reserve, Toscana Country Club, Desert Horizons",
    customerTypes: "Country club homeowners, seasonal owners, estate managers and property managers.",
    faq: [
      { q: "Can you clean a large solar array in Indian Wells in one visit?", a: "In most cases, yes. Tell us the panel count when you ask for a quote and we'll set aside enough time. If you don't know it, call us and we'll look at the roof on a satellite map." },
      { q: "Will you tell me if something looks wrong with my panels?", a: "Yes. We look over the array before and after cleaning. We clean solar, we don't repair it, so if we see damage we'll describe it and suggest you call your solar company." },
      { q: "Do I need to be in Indian Wells for the cleaning?", a: "No. We only need gate access, a clear way to the roof and the outside water turned on. Many seasonal owners set it up through a manager." },
    ],
  },

  "bermuda-dunes": {
    metaDescription: "Solar panel cleaning in Bermuda Dunes, CA, a short drive from our Palm Desert shop. Purified water, soft brushes and care around mature trees. Get a free quote.",
    heroSubtext: "Bermuda Dunes is just down the road from our Palm Desert shop. We clean solar panels here with purified water and soft brushes, and we work gently around older roofs and trees.",
    localContent: `Bermuda Dunes is small, and it's close. Our shop in Palm Desert is a short drive away, so it's easy for us to add a stop here on a day we're already working nearby.

The name tells you what's under the lawns: **sand.** Much of the community is green now, but there's still open ground near the airport and along the edges by the freeway. On a breezy day that dirt drifts over the rooftops and settles on anything flat or tilted, solar included.

**Inside the country club,** the bigger factor is trees. The community has been here for decades, and its palms, pines and shade trees have had time to grow tall. They're lovely over a patio and less helpful over a solar array. Needles, seed pods and pollen collect between the panel rows, and sap or droppings can stick hard to the glass. We clear the loose debris first, then wash, so it doesn't end up packed under the frames.

The roofs vary because the homes do. Solar was often added long after the house was built, so an array may be tucked into whatever sunny space was left. That can mean a tight corner next to a chimney or a skylight. We take our time in those spots.

Because every lot is a little different, we'd rather look at your roof than guess how often it needs cleaning.`,
    neighborhoods: "Bermuda Dunes Country Club, the Washington Street corridor, the Avenue 42 area, the Country Club Drive area",
    customerTypes: "Country club residents, longtime homeowners, seasonal owners and families.",
    faq: [
      { q: "Trees hang over my solar panels. Can you still clean them?", a: "Yes. We clear the leaves and pods, then wash the panels with a soft brush. We don't trim trees, but we'll point out which panels catch the most debris so you can decide what to do." },
      { q: "Is Bermuda Dunes in your normal service area?", a: "Yes. It's a short drive from our Palm Desert shop, and we can often plan it with other stops nearby. Your quote is based on the number of panels and how we reach them." },
      { q: "Can sap and dried droppings be removed from solar panels?", a: "Usually, yes. We soak them with purified water and work them loose with a soft brush. We won't use harsh chemicals or scrape the glass, and we'll tell you if a mark won't come off safely." },
    ],
  },

  "coachella": {
    metaDescription: "Solar panel cleaning in Coachella, CA, for newer homes near farm fields and open desert. Purified water, soft brushes and a check for birds. Get a free quote.",
    heroSubtext: "Coachella roofs collect field dust, construction dust and pigeons. We clean your solar panels with purified water and soft brushes, and we check for birds while we're there.",
    localContent: `Coachella is still a farm town as well as a growing city, and your solar panels sit in the middle of both. **When fields are worked, the soil goes up.** It's finer than the blow sand on the other side of the valley, closer to powder. It coats a panel evenly, so an array can look dull instead of dirty. Wet it a little with dew or a sprinkle of rain and it turns to a thin mud that dries hard at the bottom edge.

**New neighborhoods add their own dust.** Homes are going up on the edges of the city, and trucks and graded lots keep dirt moving until the last house on the street is done. Many newer homes came with solar on a tile roof, sometimes only a small array. When you have fewer panels, each one matters.

**Pigeons are common here.** Much of our work in Coachella has been bird proofing, clearing out nests and closing the gap under solar panels with mesh. So when we come to clean, we also look for the first signs: feathers, twigs at the edge, droppings running down the tile. If birds have settled in, cleaning the top of the panels won't fix it for long, and we'll be straight with you about that.

If all you need is a wash, that's all we'll do.`,
    neighborhoods: "The Avenue 50 corridor, the Avenue 52 area, the Bagdouma Park area, Downtown Coachella",
    customerTypes: "Families in newer homes, longtime Coachella homeowners and small businesses with rooftop solar.",
    faq: [
      { q: "Do you come all the way out to Coachella?", a: "Yes. Coachella is part of our normal service area, and our crews work across the east valley. You'll get the same crew and the same care as a home next door to our shop." },
      { q: "Does farm dust need more than a rinse?", a: "Usually. Field dust is very fine and sticks once it's been wet. We loosen it with purified water and a soft brush, then rinse it all the way off the bottom frame." },
      { q: "Should I clean my panels or bird proof them first?", a: "If birds are nesting under the panels, deal with both together. Otherwise the clean panels get dirty again. If there are no birds, a cleaning may be all you need, and we'll tell you which one it is." },
    ],
  },
};
