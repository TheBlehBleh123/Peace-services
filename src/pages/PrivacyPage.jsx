// /privacy-policy. Every statement here must stay true: update it (and UPDATED) when a tool, tracker or form changes.
import { C, fontSerif, fontSans, PHONE, PHONE_LINK, ADDRESS, BUSINESS_NAME, trackPhoneClick } from "../data/siteData";
import SEOHead from "../components/SEOHead";

const UPDATED = "December 24, 2026";
const p = { fontFamily: fontSans, fontSize: 17, fontWeight: 500, color: C.navy, lineHeight: 1.75, margin: "0 0 16px" };
const link = { color: C.navy, fontWeight: 600 };
const Out = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" style={link}>{children}</a>;

const Section = ({ id, title, children }) => (
  <section id={id} style={{ marginTop: 44, scrollMarginTop: 110 }}>
    <h2 style={{ fontFamily: fontSerif, fontSize: "clamp(23px,3vw,30px)", fontWeight: 400, color: C.navy, margin: "0 0 14px" }}>{title}</h2>
    {children}
  </section>
);
const List = ({ items }) => (
  <ul style={{ ...p, paddingLeft: 22 }}>{items.map((x, i) => <li key={i} style={{ marginBottom: 8 }}>{x}</li>)}</ul>
);

export default function PrivacyPage() {
  return (
    <main style={{ background: C.cream, color: C.navy, padding: "150px 24px 90px" }}>
      <SEOHead title={`Privacy Policy | ${BUSINESS_NAME}`} path="/privacy-policy"
        description="How Peace Solar & Window Cleaning collects, uses and protects your information, and how to stop our emails or texts." />
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap');body{margin:0}`}</style>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <h1 style={{ fontFamily: fontSerif, fontSize: "clamp(34px,5vw,52px)", fontWeight: 400, margin: "0 0 10px" }}>Privacy Policy</h1>
        <p style={{ ...p, color: `${C.navy}cc` }}>Effective and last updated: {UPDATED}</p>
        <p style={p}>
          This policy covers {BUSINESS_NAME}, also called Peace Services, run by Roland Marketing LLC ("Peace," "we," "us").
          It applies to this website, our quote forms here and on Facebook and Instagram, and our calls, texts and emails.
        </p>
        <p style={p}><strong>The short version:</strong> we use your information to give you a quote, do the work and stay in touch. We don't sell it for money. You can stop our emails or texts at any time.</p>

        <Section id="collect" title="What we collect">
          <List items={[
            <><strong>What you give us:</strong> your name, email, phone number, address, the services you want, and what you tell us about your home, such as how many windows or solar panels you have.</>,
            <><strong>Service details:</strong> appointments, estimates, invoices, plan details, notes, and photos we take of the work. Card payments go through our payment provider.</>,
            <><strong>Messages:</strong> your calls, texts and emails with us, including when they took place.</>,
            <><strong>Website visits:</strong> the pages you view, buttons you use, your device and browser, your general location, and the ad or link that brought you here. This is collected with cookies and similar tools.</>,
          ]} />
        </Section>

        <Section id="use" title="How we use it">
          <List items={[
            "Answer you, prepare your quote and schedule your service.",
            "Do the work, send invoices and look after your service plan.",
            "Send reminders, updates, and the tips and offers you can stop at any time.",
            "See how our website and ads are doing, and show our ads to people who may want our services.",
            "Prevent fraud, settle problems and follow the law.",
          ]} />
        </Section>

        <Section id="newsletter" title="Our email newsletter">
          <p style={p}>
            We send home care tips, seasonal reminders and offers about every two weeks. You can join by checking the newsletter box on our quote form.
            The box is optional, and you can get a quote without it. If you're a customer or asked us for a quote another way, we may also email you about our services.
          </p>
          <p style={p}>Every newsletter has an unsubscribe link. Use it, or just reply and ask us to stop. We'll take you off within 10 business days. We may still email you about a quote, job or bill.</p>
        </Section>

        <Section id="texts" title="Calls and text messages">
          <p style={p}>
            When you give us your number and ask for a quote, we may call and text you about it, and about your appointments and service.
            How many messages you get depends on your request. Message and data rates may apply. You don't have to agree to marketing calls or texts to buy from us.
          </p>
          <p style={p}>Reply <strong>STOP</strong> to stop our texts, or <strong>HELP</strong> for help. You can also call us at {PHONE}.</p>
          <p style={p}><strong>We don't share your mobile number, or your agreement to get texts, with third parties or affiliates for their own marketing.</strong> Only the companies that deliver our messages can use them, and only to do that.</p>
        </Section>

        <Section id="share" title="Who we share it with">
          <p style={p}>We don't sell your personal information for money. We share it only with:</p>
          <List items={[
            "Companies that help us run Peace, such as our scheduling, customer messaging, email, phone, record keeping and payment tools.",
            "Google and Meta (Facebook and Instagram), which help us measure our website and show our ads.",
            "Others when the law requires it, to protect people or property, or if the business is sold or merged.",
          ]} />
        </Section>

        <Section id="cookies" title="Cookies and ads">
          <p style={p}>
            We use Google Analytics, Google Ads and, on some pages, the Meta pixel. These companies may collect information about what you do on our site and on other sites over time.
          </p>
          <p style={p}>
            You can block cookies in your browser, use <Out href="https://tools.google.com/dlpage/gaoptout">Google's Analytics opt-out</Out>, and change your ad choices
            at <Out href="https://myadcenter.google.com/">Google My Ad Center</Out> or in your Facebook and Instagram settings. The website still works without cookies.
          </p>
          <p style={p}>Some browsers send a "Do Not Track" signal. Our website doesn't respond to those signals today.</p>
        </Section>

        <Section id="choices" title="Your choices">
          <p style={p}>You can ask us to show you, correct or delete the information we have about you. Call us or write to the address below. We may need to check that it's really you, and we may have to keep some records, such as invoices, for taxes or legal reasons.</p>
          <p style={p}>We keep your information for as long as we need it for the reasons above. We take reasonable steps to protect it, but no system is perfectly secure.</p>
        </Section>

        <Section id="other" title="Children and other websites">
          <p style={p}>Our website is for adults. We don't knowingly collect information from children under 13. We link to other websites, such as Facebook and Instagram, and their own privacy policies apply there.</p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p style={p}>If we change this policy, we'll post the new version here with a new date. If a change is a big one, we'll point it out on this page.</p>
        </Section>

        <Section id="contact" title="Contact us">
          <p style={p}>
            {BUSINESS_NAME} (Roland Marketing LLC)<br />{ADDRESS.street}, {ADDRESS.city}<br />
            <a href={PHONE_LINK} onClick={trackPhoneClick} style={link}>{PHONE}</a>
          </p>
        </Section>
      </div>
    </main>
  );
}
