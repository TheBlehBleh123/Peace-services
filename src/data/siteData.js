import { STATS } from "./siteStats.js";
/* Shared constants, images, and data for Peace Solar & Window Cleaning */

export const IMG = {
  logo:      "/images/site/logo.png",
  hero:      "/images/site/hero.jpg",
  story:     "/images/site/story.jpg",
  window:    "/images/site/window.jpg",
  solar:     "/images/site/solar.jpg",
  bird:      "/images/site/bird.jpg",
  christmas: "/images/site/christmas.jpg",
};

export const C = { navy:"#3d4b65", sage:"#8a9d89", cream:"#f4f1ea", offwhite:"#e6e6e6", white:"#ffffff" };
export const fontSerif = `"Fraunces","Playfair Display",Georgia,serif`;
export const fontSans = `"Inter",system-ui,-apple-system,sans-serif`;
export const fontDisplay = `"Space Grotesk",sans-serif`;

export const PHONE = "760-299-5187";
export const PHONE_LINK = "tel:7602995187";
export const ADDRESS = { street: "75101 Sego Ln, Suite F", city: "Palm Desert, CA 92211" };
export const trackPhoneClick = () => { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: 'phone_call_click' }); };
export const BUSINESS_NAME = "Peace Solar & Window Cleaning";
// Every mention of the bird proofing guarantee uses this line. Always keep "up to".
export const BIRD_GUARANTEE = "up to a 5-year guarantee";
export const DOMAIN = "https://www.peace-services.com";

export const AREAS = [
  { slug: "palm-desert", name: "Palm Desert" },
  { slug: "la-quinta", name: "La Quinta" },
  { slug: "indio", name: "Indio" },
  { slug: "rancho-mirage", name: "Rancho Mirage" },
  { slug: "cathedral-city", name: "Cathedral City" },
  { slug: "coachella", name: "Coachella" },
  { slug: "indian-wells", name: "Indian Wells" },
  { slug: "bermuda-dunes", name: "Bermuda Dunes" },
  { slug: "palm-springs", name: "Palm Springs" },
  { slug: "desert-hot-springs", name: "Desert Hot Springs" },
];

export const SERVICES = [
  {
    slug: "solar-panel-cleaning",
    title: "Solar Panel Cleaning",
    shortTitle: "Solar Cleaning",
    icon: "Sun",
    img: "/images/site/svc-solar.jpg",
    metaTitle: "Solar Panel Cleaning Coachella Valley | Peace",
    metaDescription: "Solar panel cleaning across the Coachella Valley with purified water and soft brushes. Local crew based in Palm Desert, serving Palm Springs to Coachella. Free quotes.",
    heroHeadline: "Solar Panel Cleaning in the Coachella Valley",
    heroSubtext: "Desert dust, pollen and bird droppings block the sunlight your panels need. We wash them off with purified water and soft brushes, and we look over every panel while we're up there.",
    sections: [
      {
        heading: "Why Your Solar Panels Need Professional Cleaning",
        content: `Living in the Coachella Valley means your solar panels deal with blowing sand, hard water spots and pollen most of the year. Panels make power from sunlight, and anything sitting on the glass blocks some of it. Most homeowners can't see their panels from the ground, so they don't notice how dirty they are.

How much power you lose depends on how dirty the panels are, how they're tilted and how long it's been since the last cleaning. A light rain usually doesn't fix it. It turns the dust to mud, and the mud dries along the bottom edge.

We use purified water and soft brushes. That takes off desert grime and dried droppings without harsh chemicals or pressure washing.`
      },
      {
        heading: "Our Solar Panel Cleaning Process",
        content: `Every Peace solar cleaning follows a meticulous 4-step process:

1. **Pre-Inspection**: We check every panel for damage, loose connections, and critter activity before we start. If we spot anything concerning, we document it and let you know.

2. **Purified Water Rinse**: We use a deionized water system that leaves zero mineral deposits. This is critical in the Coachella Valley where tap water is notoriously hard and would leave white spots on your panels.

3. **Soft-Brush Detailing**: Stubborn buildup like bird droppings and tree sap gets gentle scrubbing with soft brushes. No harsh chemicals, no pressure washing.

4. **Post-Clean Verification**: We visually inspect every panel after cleaning and document the results. If you have a solar app, compare the numbers before and after on two sunny days.`
      },
      {
        heading: "How Often Should You Clean Solar Panels in the Desert?",
        content: `The Coachella Valley's desert climate means more frequent cleaning than most areas of the country. We recommend:

- **Quarterly cleaning** for most desert homes, and for any home near open sand (our Quarterly Pro Package includes this with 20% off)
- **Bi-annual cleaning** at minimum. Before and after summer is ideal
- **After a big dust storm**, if your panels were due soon anyway

Our most popular option is the Quarterly Pro Package. Your cleanings are scheduled for you and you save 20% on every visit.`
      }
    ],
    faq: [
      { q: "How much does solar panel cleaning cost in the Coachella Valley?", a: "Pricing depends on the number of panels and accessibility. We provide free, no-obligation quotes. You also save on every cleaning with one of our plans." },
      { q: "Is your cleaning method safe for my solar panels?", a: "We clean with purified water and soft brushes, and never use harsh chemicals or pressure washers. Every maker has its own care rules, so if you have a question about your warranty, check your paperwork or ask your solar company. We're happy to tell them exactly how we clean." },
      { q: "How quickly will I see results after cleaning?", a: "The panels look clean the same day. How much more power you see depends on how dirty they were, the weather and your system. The best way to check is your solar app: compare a sunny day before the cleaning with a sunny day after it." },
      { q: "Do you clean solar panels on tile roofs and two-story homes?", a: "Yes, we're fully equipped and insured for all roof types including tile, flat, and steep-pitch roofs. We clean both single and multi-story homes safely." },
    ]
  },
  {
    slug: "window-cleaning",
    title: "Window Cleaning",
    shortTitle: "Window Cleaning",
    icon: "Wind",
    img: "/images/site/svc-window.jpg",
    metaTitle: "Window Cleaning Coachella Valley | Peace",
    metaDescription: `Professional window cleaning in Palm Desert, La Quinta, Indio & Coachella Valley. Interior & exterior. Streak-free guaranteed. ${STATS.reviews}+ 5-star reviews. Free quotes!`,
    heroHeadline: "Window Cleaning in the Coachella Valley",
    heroSubtext: "Crystal clear windows, guaranteed. We clean off the desert dust and water spots and leave every pane streak-free, inside and out. If you find a streak, we come back.",
    sections: [
      {
        heading: "Professional Window Cleaning for Desert Homes",
        content: `Coachella Valley homeowners know the struggle: you clean your windows and within days, desert dust and hard water spots are back. That's because standard cleaning methods don't address the mineral-rich water and fine sand particles unique to our desert climate.

Peace Solar & Window Cleaning uses professional-grade purified water systems and specialized squeegee techniques that deliver a streak-free finish that lasts. We clean both exterior and interior windows, frames, screens, and tracks — leaving your home looking brand new.

Whether you have floor-to-ceiling glass walls overlooking the mountains, skylights, or standard residential windows, our team handles it all with care and precision. We're fully insured and trained for multi-story homes, tile roofs, and hard-to-reach windows.`
      },
      {
        heading: "Interior & Exterior Window Cleaning",
        content: `We offer two levels of window cleaning service:

**Exterior Only** — Perfect for maintenance between full cleans. We clean all exterior glass surfaces, remove cobwebs and debris from frames, and ensure your home's curb appeal stays sharp.

**Interior & Exterior** — Our full-service option. We clean both sides of every window, detail the frames and sills, clean screens, and remove built-up dust from tracks. This is the service most of our recurring customers choose.

Both options include our satisfaction guarantee: if you find a single streak, we'll come back and make it right, no questions asked.`
      },
      {
        heading: "Why Desert Homes Need Regular Window Cleaning",
        content: `The Coachella Valley presents unique challenges for keeping windows clean:

- **Hard water deposits**: Our local water is hard. Sprinkler overspray and rain create stubborn mineral spots that etch into glass over time if not properly removed.
- **Desert dust and sand**: Fine particulate from the valley floor and seasonal wind events coats everything. When combined with morning dew, it creates a gritty film.
- **Sun damage**: UV exposure accelerates oxidation on window frames and seals. Regular cleaning helps identify deterioration before it becomes costly.

We recommend quarterly window cleaning for most Coachella Valley homes, especially those near golf courses, construction zones, or open desert areas.`
      }
    ],
    faq: [
      { q: "Do you clean both inside and outside windows?", a: "Yes! We offer both exterior-only and full interior + exterior window cleaning. Most of our recurring customers add the inside whenever they feel it's needed." },
      { q: "How do you handle hard water stains on windows?", a: "We use professional-grade purified water and specialized hard water removal techniques designed for the Coachella Valley's mineral-heavy water. For severe buildup, we use safe restoration compounds that won't damage your glass." },
      { q: "Do you clean screens and tracks?", a: "Yes, our full-service window cleaning includes frames, sills, dusting your screens, and slider tracks with an interior cleaning." },
      { q: "How often should I get my windows cleaned in the desert?", a: "We recommend quarterly cleaning for most desert homes. Our Quarterly Pro Package makes this easy with automatic scheduling, 20% off every clean, and unlimited rain insurance." },
    ]
  },
  {
    slug: "bird-proofing",
    title: "Bird Proofing",
    shortTitle: "Bird Proofing",
    icon: "ShieldCheck",
    img: "/images/site/svc-bird.jpg",
    metaTitle: "Solar Panel Bird & Pigeon Proofing | Coachella Valley",
    metaDescription: `Pigeons under your solar panels? We clear the nests, clean the panels and seal the edges with mesh, with ${BIRD_GUARANTEE}. Free estimates across the Coachella Valley.`,
    heroHeadline: "Solar Panel Bird & Pigeon Proofing in the Coachella Valley",
    heroSubtext: "Protect your solar investment from birds. Pigeons love the shade under solar panels, and they leave nests, droppings and noise behind. We clear them out, clean up and close the gap with mesh.",
    sections: [
      {
        heading: "Why Solar Panels Attract Birds in the Coachella Valley",
        content: `Solar panels create the perfect shelter for pigeons, doves, and other desert birds. The gap between your panels and the roof provides shade from the brutal Coachella Valley sun, protection from predators, and a warm roosting spot.

The problem? Bird nesting under solar panels causes real problems:

- **Droppings pile up** on the panels, the roof and the patio below, and they dry hard in the sun
- **Nesting materials block the airflow** under the panels and sit against the wiring
- **Debris traps moisture** against the roof underneath
- **Health hazard**: bird droppings can carry bacteria and fungi

Left alone, the nests get bigger and the cleanup gets harder. Bird proofing closes the gap so the birds have to find another spot.`,
        photo: { src: "/images/bird-proofing/mesh-clean-panels.jpg", alt: "Bird proofing mesh sealed around clean solar panels on a Coachella Valley home", caption: "Finished install: mesh sealed around the whole array, panels cleaned." }
      },
      {
        heading: "Our Bird Proofing Installation Process",
        content: `Peace installs professional-grade critter guards (also called solar panel bird mesh) that create a physical barrier preventing birds from nesting under your panels.

**What's included:**
- Full removal of existing nests, droppings, and debris from under panels
- Thorough cleaning of panels and surrounding roof area
- Installation of heavy-duty galvanized mesh clips around the entire perimeter of your solar array
- Mesh is attached without drilling into your roof or panels
- Clean, low-profile finish that's virtually invisible from the ground

Our critter guards are built to withstand the Coachella Valley's extreme temperatures, UV exposure, and wind. Every install comes with ${BIRD_GUARANTEE}.`,
        cta: { heading: "Want this done on your home?", sub: "Free estimate. We clear the nests, clean the panels, and seal every edge in one visit." },
        photo: { src: "/images/bird-proofing/mesh-panel-corner.jpg", alt: "Close-up of bird proofing mesh wrapped tight around a solar panel corner", caption: "Corners wrapped tight, so there is no gap for a pigeon to squeeze through." }
      },
      {
        heading: "Signs You Need Bird Proofing",
        content: `Not sure if you have a bird problem? Look for these signs:

- Pigeons roosting on or around your solar panels, especially in early morning or evening
- Bird droppings on your panels, roof, or patio below the panels
- Visible nesting material (twigs, leaves, feathers) poking out from under panels
- Scratching or cooing sounds coming from your roof
- Stains on your roof or fascia boards below the panel array

If you've noticed any of these signs, don't wait. The longer birds nest, the more there is to clean out. We offer free inspections and can usually install bird proofing on the same visit as a solar panel cleaning.`,
        photo: { src: "/images/bird-proofing/mesh-long-run.jpg", alt: "Long run of bird proofing mesh sealing the gap under clean solar panels", caption: "Every edge sealed. Clean panels, nothing nesting underneath." }
      }
    ],
    faqCta: { heading: "Ready to get the birds out for good?", sub: `Free estimate, ${BIRD_GUARANTEE}, and ${STATS.reviews}+ five-star reviews across the Coachella Valley.` },
    faq: [
      { q: "Do you do pigeon proofing for solar panels?", a: "Yes. Pigeons are the birds we see most under solar panels in the valley. Pigeon proofing and bird proofing are the same job: we clear the nests, clean up and seal the edges with mesh." },
      { q: "Will bird proofing damage my solar panels or roof?", a: "No. Our critter guards attach with specialized clips that don't require drilling into your roof or panels. If your panels are leased or under warranty, check with your solar company first. We're glad to explain how the mesh goes on." },
      { q: "How long does bird proofing last?", a: `We use PVC-coated galvanized mesh made for desert sun and wind, because the wrong material can make the problem worse. Your install comes with ${BIRD_GUARANTEE}, and we go over what it covers at your estimate.` },
      { q: "Can you remove existing bird nests before installing?", a: "Yes, nest and debris removal is included in every bird proofing installation. We fully clean the area under your panels before installing the mesh barrier." },
      { q: "How much does solar panel bird proofing cost?", a: "Pricing greatly depends on the perimeter of the solar system (amount of mesh needed) and how much waste we find under the panels. Quotes are free and done in person." },
    ]
  },
  {
    slug: "holiday-lighting",
    title: "Holiday Lighting",
    shortTitle: "Holiday Lighting",
    icon: "Snowflake",
    img: IMG.christmas,
    metaTitle: "Christmas Light Installation | Coachella Valley",
    metaDescription: "Christmas light installation in the Coachella Valley. We provide the lights, install them, take them down and store them for next year. Homes and businesses. Free quotes.",
    heroHeadline: "Christmas & Holiday Light Installation in the Coachella Valley",
    heroSubtext: "Effortless holiday lighting for your home. Skip the ladder and the tangled strands. We provide the lights, put them up, keep them working, take them down and store them.",
    sections: [
      {
        heading: "Christmas Lights, Handled From Start to Finish",
        content: `The holidays should be about enjoying time with family, not weekends on a ladder untangling lights. Peace Solar & Window Cleaning offers full-service holiday lighting for homes and businesses across the Coachella Valley.

From classic warm white rooflines to full custom displays, we handle every detail:

- **Custom design consultation** — We work with you to create the perfect look for your home
- **Professional installation** — Our trained team handles all the ladder work safely
- **Maintenance** — If a bulb goes out or a strand shifts, we come back and fix it
- **Takedown and storage** — After the season, we take everything down and store the lights for next year

We install from early November and take lights down in January. Book early in the season, because the schedule fills up fast.`
      },
      {
        heading: "Residential & Commercial Holiday Lighting",
        content: `**For Homeowners:** Transform your home into the neighborhood showpiece. We offer roofline lighting, tree wrapping, palm tree wrapping, neatly wired to an automatic timer. Choose from classic, modern, or custom color schemes.

**For Businesses:** Make your storefront or office stand out during the busiest shopping season. A lit storefront feels welcoming when the sun sets early. We work with HOAs, shopping centers, restaurants, and office buildings.

**For HOAs & Property Managers:** We offer community-wide holiday lighting packages for common areas, clubhouses, and entrances. Consistent, professional results across your entire property.`
      }
    ],
    faq: [
      { q: "When should I book Christmas light installation?", a: "We recommend booking by early October to secure your preferred installation date. Our November and December schedule fills up quickly. Installation typically begins in early November." },
      { q: "Do you provide the lights or do I need to buy them?", a: "We provide all of the lights. They're commercial-grade LEDs, and we only install lights we provide." },
      { q: "Do you take down the lights after the holidays?", a: "Yes! Takedown and storage are included. We usually take lights down in January and store them for next season." },
      { q: "Do you do commercial holiday lighting?", a: "Absolutely. We serve businesses, HOAs, shopping centers, and commercial properties throughout the Coachella Valley." },
    ]
  },
];

export const PLANS = [
  {name:"One-Time Cleaning",features:[{t:"Full Price",on:false},{t:"Auto-Scheduled",on:false},{t:"Unlimited Rain-Insurance",on:false}],hl:false,borderColor:"#000000"},
  {name:"Bi-Annual Basic Package",features:[{t:"10% OFF Each Clean",on:true},{t:"Scheduled 2x a year",on:true},{t:"Unlimited Rain-Insurance",on:false}],hl:false,borderColor:"#000000"},
  {name:"Quarterly Pro Package",features:[{t:"20% OFF Each Clean",on:true},{t:"Scheduled 4x a year",on:true},{t:"Unlimited Rain-Insurance",on:true}],hl:true,borderColor:"#8a9d89"},
];

export const FALLBACK_REVIEWS = [
  // Takeout reviews (from Google Business Profile export)
  { author_name: "Bryson Lundquist", rating: 5, text: "Peace cleaning came and cleaned my solar panels. He did a great job and was very professional. Would highly recommended them." },
  { author_name: "Allen Philip Gapuz", rating: 5, text: "Did a good job! Very nice guys, easy to talk to with regards to issues that needed resolving.. good luck and thank you!" },
  { author_name: "Roger", rating: 5, text: "Outstanding service cleaning our solar panels. So careful not to damage the roof or the difficult access to it. Highly recommended them." },
  { author_name: "Holly DeTizio", rating: 5, text: "The Peace Family did a very great job at pigeon proofing my solar panels. Great communication, fast service, friendly and knowledgeable." },
  { author_name: "R. Travis Lee", rating: 5, text: "These guys are prompt, efficient, and professional. Couldn't ask for better." },
  { author_name: "Joe Camareno", rating: 5, text: "Fantastic results. Jack and his crew were great in my home with a dog and two cats. I am very happy and I look forward to the next visit in six months." },
  { author_name: "Kathleen Rippinger Russell", rating: 5, text: "I highly recommend this place. The owner is great. They do a good job. They come every six months and you get a better deal when they do that and your windows are clean all year long." },
  { author_name: "Bryan Wilson", rating: 5, text: "The team is prompt, courteous and extremely professional. They treat your home as it was their own. It's also super cool to see your solar production JUMP after the cleaning of your solar panels. Higher solar production, means a lower electric bill!" },
  { author_name: "Christian Parto", rating: 5, text: "Very professional. They leave my windows and solar panels always crystal clear. These guys are very respectful too. Hands down." },
  { author_name: "Debbie Feller Glassman", rating: 5, text: "The best windows, screens, frames job we ever had. Truly. The two young men who run this company are so nice, friendly and professional. We will only use them from here on in." },
  { author_name: "John Hunter", rating: 5, text: "Excellent job by these guys. Highly recommend them. We gave 4 levels including 'roof only access window' and was no problem. Friendly and knowledgeable, will definitely use them again." },
  { author_name: "Nigel Banister", rating: 5, text: "The gentlemen were professional, detailed and efficient." },
  { author_name: "Nicole Boyles", rating: 5, text: "Peace solar is professional and have great communication. The guys are knowledgeable and work hard. They knew exactly what the problem was and knew exactly what to do!" },
  { author_name: "Foster Marruffo", rating: 5, text: "I have finally found the perfect cleaners for my Solar Panels! I would 100% recommend Jack (Peace Solar and Window Cleaning) and his team to keep my solar panels clean!" },
  // Previously sourced reviews
  { author_name: "Jamie Morreale", rating: 5, text: "They were extremely easy to work with and did an amazing job. They showed up and were quick and efficient and worked around my schedule and my unique needs. Highly recommend, will definitely have them out again." },
  { author_name: "Christine McCarron", rating: 5, text: "I have already recommended these guys at my work place! They have the best attitude and were very good at their job! They worked quickly because I had a dentist appointment that I forgot I booked months ago. They were excellent and I thought the price was reasonable." },
  { author_name: "Pedro D Reyes", rating: 5, text: "Peace Solar Cleaning was amazing from start to finish and extremely easy to work with. They took the time to explain the entire process in a way that actually made sense. Highly recommend their services to anyone in the valley." },
  { author_name: "Felipe S", rating: 5, text: "I'm glad I went with Peace solar and window cleaning. Jack was very helpful with options on pigeon deterrents. Installation was easy and fast. Definitely would recommend to my friends and family." },
  { author_name: "Salam Khoury Ramirez", rating: 5, text: "Excellent job every time! We've used Peace Solar and Window Cleaning in the past for cleaning services and more recently for Christmas light hanging. Their work is impeccable and the crew is professional, kind, and eager to serve." },
  { author_name: "John Lehman", rating: 5, text: "Amazing work by this team. Great guys, hard workers, quality products and attention to detail. Were super happy with our Christmas light installation and will be working with them again for our windows and solar cleaning." },
  { author_name: "Louie Becerra", rating: 5, text: "Jack and Ben are friendly and professional. I had a bad pigeon problem (a flock of them) under my solar panels. I'm glad I called them out here. Great job! And they worked on my panels while it was raining." },
];

export const GHL_WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/EmqV3yHGqNtAgSD5vZXQ/webhook-trigger/2f29cb6a-7ba0-4132-88e4-53c79c2fd356";
