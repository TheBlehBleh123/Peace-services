import { useEffect, useRef, useState } from "react";
import { GHL_WEBHOOK_URL } from "../data/siteData";
import { trackLead, BIRD_PIXEL_ID } from "../lib/metaPixel";
import { Arrow } from "./Kit";
import "../styles/forms.css";

const Icon = ({ d }) => <svg viewBox="0 0 20 20" aria-hidden="true"><path d={d} /></svg>;
// Lets a choice card work from the keyboard (Tab, then Enter or Space) and read as a button
const choice = (on, pick) => ({ role: 'button', tabIndex: 0, 'aria-pressed': on, onClick: pick, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } } });
const TICK = "M4 10.5l4 4 8-9";
const Back = ({ onClick }) => <button className="quiz-back" onClick={onClick}><Icon d="M12 5l-5 5 5 5" /> Back</button>;

export default function QuizModal({ onClose }) {
  const box = useRef(null);
  // Escape closes the form; Tab stays inside it; focus returns to the button that opened it
  useEffect(() => {
    const opener = document.activeElement;
    box.current.focus({ preventScroll: true });
    const keys = e => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const all = [...box.current.querySelectorAll('button:not(:disabled),input,[tabindex="0"]')];
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement === edge || !box.current.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? all[all.length - 1] : all[0]).focus(); }
    };
    document.addEventListener('keydown', keys);
    return () => { document.removeEventListener('keydown', keys); opener?.focus?.({ preventScroll: true }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per opening
  }, []);
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [windowType, setWindowType] = useState('');
  const [timeline, setTimeline] = useState('');
  const [form, setForm] = useState({ first: '', last: '', email: '', phone: '' });
  const [newsletter, setNewsletter] = useState(false); // starts unchecked on purpose: people choose to join

  const toggleSvc = (val) => {
    setServices(prev => prev.includes(val) ? prev.filter(s => s !== val) : [...prev, val]);
  };

  const nextAfterServices = () => services.includes('window_cleaning') ? '1b' : 2;
  const prevBeforeTimeline = () => services.includes('window_cleaning') ? '1b' : 1;

  const goTo = (s) => setStep(s);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const formatPhone = (raw) => {
    const digits = raw.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0,3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  };
  const handlePhoneChange = (e) => {
    setForm({ ...form, phone: formatPhone(e.target.value) });
  };
  const phoneDigits = form.phone.replace(/\D/g, '');

  const formValid = form.first && form.last && isValidEmail(form.email) && phoneDigits.length === 10;

  const handleSubmit = () => {
    const data = {
      first_name: form.first,
      last_name: form.last,
      email: form.email,
      phone: form.phone.replace(/\D/g, ''),
      services: services.join(', '),
      window_type: windowType || 'N/A',
      timeline: timeline,
      source: window.location.pathname,
      newsletter_opt_in: newsletter ? 'yes' : 'no',
    };
    console.log('Quiz submitted:', data);

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'quote_form_submit' });

    // Bird-proofing Meta Lead — fires ONLY when bird proofing is in the submission.
    if (services.includes('bird_proofing')) {
      console.log('[bird pixel] firing Lead. services =', services);
      trackLead(BIRD_PIXEL_ID);
    } else {
      console.log('[bird pixel] NOT firing (bird not selected). services =', services);
    }

    if (GHL_WEBHOOK_URL && GHL_WEBHOOK_URL !== "PASTE_YOUR_WEBHOOK_URL_HERE") {
      fetch(GHL_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(err => console.error('Webhook error:', err));
    }

    setStep('done');
  };

  const stepProgress = { 1: 10, '1b': 50, 2: 50, 3: 90, done: 100 };
  const progressPct = stepProgress[step] ?? 0;

  const svcItems = [
    { val: 'window_cleaning', label: 'Window Cleaning', img: 'window' },
    { val: 'solar_cleaning', label: 'Solar Cleaning', img: 'solar' },
    { val: 'bird_proofing', label: 'Bird Proofing', img: 'bird' },
    { val: 'holiday_lighting', label: 'Holiday Lighting', img: 'lights' },
  ];

  return (
    <div className="quiz-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="quiz-modal" ref={box} role="dialog" aria-modal="true" aria-label="Free quote" tabIndex={-1}>
        {/* Progress and close, always in view */}
        <div className="quiz-progress">
          <div className="quiz-bar-track">
            <div className="quiz-bar-fill" style={{ transform: `scaleX(${progressPct / 100})` }} />
          </div>
          <button className="quiz-close" aria-label="Close" onClick={onClose}><Icon d="M4 4l12 12M16 4L4 16" /></button>
        </div>

        {/* Step 1: Services */}
        {step === 1 && (
          <div className="quiz-body" key="s1">
            <h2 className="quiz-title">What service are you interested in?</h2>
            <p className="quiz-sub">Select all that apply</p>
            <div className="quiz-card-grid pics">
              {svcItems.map(s => (
                <div key={s.val} className={`qcard ${services.includes(s.val) ? 'sel' : ''}`} {...choice(services.includes(s.val), () => toggleSvc(s.val))}>
                  <img src={`/media/${s.img}.jpg`} alt="" width="600" height="1066" />
                  <div className="qcard-label">{s.label}</div>
                  <div className="qcard-check"><Icon d={TICK} /></div>
                </div>
              ))}
            </div>
            <button className="quiz-next primary" disabled={services.length === 0} onClick={() => goTo(nextAfterServices())}>
              Next <Arrow />
            </button>
          </div>
        )}

        {/* Step 1b: Window type */}
        {step === '1b' && (
          <div className="quiz-body" key="s1b">
            <Back onClick={() => goTo(1)} />
            <h2 className="quiz-title">What type of window cleaning?</h2>
            <p className="quiz-sub">Choose one</p>
            <div className="quiz-card-grid">
              {[
                { val: 'outsides_only', label: 'Outsides Only', desc: 'Exterior windows & frames' },
                { val: 'insides_and_outsides', label: 'Insides & Outsides', desc: 'Full interior + exterior clean' },
              ].map(o => (
                <div key={o.val} className={`qcard ${windowType === o.val ? 'sel' : ''}`} {...choice(windowType === o.val, () => setWindowType(o.val))}>
                  <div className="qcard-label">{o.label}</div>
                  <div className="qcard-desc">{o.desc}</div>
                  <div className="qcard-check one"><Icon d={TICK} /></div>
                </div>
              ))}
            </div>
            <button className="quiz-next primary" disabled={!windowType} onClick={() => goTo(2)}>
              Next <Arrow />
            </button>
          </div>
        )}

        {/* Step 2: Timeline */}
        {step === 2 && (
          <div className="quiz-body" key="s2">
            <Back onClick={() => goTo(prevBeforeTimeline())} />
            <h2 className="quiz-title">How soon do you need this done?</h2>
            <p className="quiz-sub">Choose one</p>
            <div className="quiz-timeline-grid">
              {[
                { val: 'asap', label: 'ASAP', desc: 'As soon as possible' },
                { val: '1_2_weeks', label: '1–2 Weeks', desc: 'Schedule me in' },
                { val: 'just_info', label: 'Just Info', desc: 'Getting info for now' },
              ].map(o => (
                <div key={o.val} className={`qcard ${timeline === o.val ? 'sel' : ''}`} {...choice(timeline === o.val, () => setTimeline(o.val))}>
                  <div className="qcard-label">{o.label}</div>
                  <div className="qcard-desc">{o.desc}</div>
                  <div className="qcard-check one"><Icon d={TICK} /></div>
                </div>
              ))}
            </div>
            <button className="quiz-next primary" disabled={!timeline} onClick={() => goTo(3)}>
              Next <Arrow />
            </button>
          </div>
        )}

        {/* Step 3: Contact */}
        {step === 3 && (
          <div className="quiz-body" key="s3">
            <Back onClick={() => goTo(2)} />
            <h2 className="quiz-title">Let's get to know you!</h2>
            <p className="quiz-sub">We'll reach out with your personalized quote</p>
            <div className="quiz-fields">
              <div className="quiz-form-row">
                <div>
                  <label className="quiz-label" htmlFor="q-first">First Name</label>
                  <input className="quiz-input" id="q-first" placeholder="Jack" value={form.first} onChange={e => setForm({ ...form, first: e.target.value })} />
                </div>
                <div>
                  <label className="quiz-label" htmlFor="q-last">Last Name</label>
                  <input className="quiz-input" id="q-last" placeholder="Smith" value={form.last} onChange={e => setForm({ ...form, last: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="quiz-label" htmlFor="q-email">Email</label>
                <input className={`quiz-input ${form.email && !isValidEmail(form.email) ? 'bad' : ''}`} type="email" id="q-email" placeholder="jack@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                {form.email && !isValidEmail(form.email) && <span className="quiz-hint bad">Please enter a valid email</span>}
              </div>
              <div>
                <label className="quiz-label" htmlFor="q-phone">Phone Number</label>
                <input className="quiz-input" type="tel" id="q-phone" placeholder="(760) 555-1234" value={form.phone} onChange={handlePhoneChange} maxLength={14} />
                {form.phone && phoneDigits.length < 10 && phoneDigits.length > 0 && <span className="quiz-hint">{10 - phoneDigits.length} digits remaining</span>}
              </div>
              <label className="quiz-opt">
                <input type="checkbox" name="newsletter_opt_in" checked={newsletter} onChange={e => setNewsletter(e.target.checked)} />
                <span>Yes, you can contact me with offers from Peace. I can unsubscribe at any time.</span>
              </label>
            </div>
            <button className="quiz-next submit" disabled={!formValid} onClick={handleSubmit}>
              Get My Quote <Arrow />
            </button>
            <p className="quiz-legal">
              By tapping Get My Quote, you agree that Peace Solar & Window Cleaning may call, text and email you about your quote and service. Message frequency varies. Message and data rates may apply. Reply STOP to stop or HELP for help. See our <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
            </p>
          </div>
        )}

        {/* Done */}
        {step === 'done' && (
          <div className="quiz-body quiz-done" key="sdone">
            <Icon d={TICK} />
            <h2 className="quiz-title">You're all set!</h2>
            <p className="quiz-sub">We'll be in touch shortly with your personalized quote. Welcome to the Peace family.</p>
          </div>
        )}
      </div>
    </div>
  );
}
