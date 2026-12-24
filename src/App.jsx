// Home page. Shared pieces live in components/Kit.jsx, the menu and footer in components/Layout.jsx, styles in styles/site.css.
import { STATS } from "./data/siteStats.js";
import { IMG } from "./data/siteData";
import { Badge, CallButton, Clip, Counters, PauseButton, Plans, Wall } from "./components/Kit";
import { HomeReviews } from "./components/ReviewMarquee";
import { ServiceAreas } from "./components/Layout";

const SERVICES = [
  { to: "/services/window-cleaning", title: "Window Cleaning", img: "/media/window.jpg", clip: "window", text: "Clean glass inside and out, with frames, sills and screens." },
  { to: "/services/solar-panel-cleaning", title: "Solar Cleaning", img: "/media/solar.jpg", clip: "solar", text: "Dust and droppings washed off with purified water and soft brushes." },
  { to: "/services/bird-proofing", title: "Bird Proofing", img: "/media/bird.jpg", clip: "bird", text: "Pigeon nests cleared and the gap under your panels sealed with mesh." },
  { to: "/services/holiday-lighting", title: "Holiday Lighting", img: "/media/lights.jpg", clip: "lights", text: "Christmas lights provided, installed, taken down and stored." },
].map(s => ({ ...s, alt: `${s.title} services in Coachella Valley` }));

const VALUES = [
  { t: "Trustworthy", d: "We are stable and honest, and this is our foundation. No hidden fees, just clear results.", paths: ["M12 2l8 3v6c0 5-3.4 8.600-8 11-4.600-2.400-8-6-8-11V5z", "M8.500 12l2.500 2.500 4.500-5"] },
  { t: "Ambitious", d: "We are developing, and you will notice it every time you contact us. Constantly improving our craft.", paths: ["M3 20l6-8 4 4 8-12", "M15 4h6v6"] },
  { t: "Attentive", d: "Our standard is to always keep excellent quality. We sweat the small stuff so you don't have to.", paths: ["M12 21C5 16 2 12.500 2 8.500A5 5 0 0 1 12 6a5 5 0 0 1 10 2.500c0 4-3 7.500-10 12.500z"] },
];

// Written once per layout (over the photo on computers, under it on phones), as it always has been.
const Join = ({ className }) => (
  <div className={`over ${className}`}>
    <div><h2>Join the Peace Family</h2><p>Over {STATS.families} families in the Coachella Valley trust PEACE for their window and solar cleaning needs.</p></div>
    <Counters />
  </div>
);

export default function App({ onQuizOpen }) {
  return (
    <main>
      <div className="hero" id="top">
        <Clip hero name="hero-wide" phone="hero-phone" poster="hero-video" standIn="hero-phone" />
        <div className="txt">
          <h1><span className="eyebrow">Window &amp; Solar Panel Cleaning in the Coachella Valley</span>{" "}Coachella Valley Homeowners — Never worry about cleanings again</h1>
          <p>We believe Exterior Cleanings should bring you peace of mind. We bring a new standard of service that's as reliable as the Desert Sun.</p>
          <div className="acts"><button type="button" className="btn main" onClick={onQuizOpen}>Get a Quick and Easy Quote</button><CallButton /></div>
          <Badge />
        </div>
        <PauseButton hero className="pause" />
      </div>

      <section className="svc" id="services">
        <header><h2>Our Services</h2><div><p>From the desert sun to the winter lights, we keep your home shining year-round.</p><div className="kinds"><span>Residential</span><span>Commercial</span></div></div></header>
        <Wall items={SERVICES} as="h4" />
      </section>

      <section className="crew">
        <img src={IMG.hero} width="1400" height="1050" alt="Professional solar panel and window cleaning team in Coachella Valley, California" loading="lazy" />
        <Join className="wide-only" /><Join className="phone-only" />
      </section>
      <section className="vals">
        {VALUES.map(v => <div key={v.t}><svg viewBox="0 0 24 24" aria-hidden="true">{v.paths.map(d => <path key={d} pathLength="1" d={d} />)}</svg><h3>{v.t}</h3><p>{v.d}</p></div>)}
      </section>

      <Plans onQuizOpen={onQuizOpen} />
      <ServiceAreas />
      <HomeReviews />

      <section className="story" id="story">
        <img src={IMG.story} width="1050" height="1400" alt="Peace Solar & Window Cleaning founders Jack and Ben in the Coachella Valley" loading="lazy" />
        <div><h2>Our Story</h2>
          <p>Fueled by a lifelong friendship, Founders Jack and Ben started Peace after seeing homeowners trapped in solar contracts that required cleanings without providing a solution.</p>
          <p>Today, we go beyond just solar. Our mission is to reinvent your home and remove the stress of upkeep through a NEW standard of service that is as reliable as the Desert Sun.</p>
        </div>
      </section>
    </main>
  );
}
