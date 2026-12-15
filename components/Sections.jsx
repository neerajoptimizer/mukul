import ContactForm from './ContactForm';
import { Icon, FacebookIcon, YouTubeIcon } from './Icons';

export const WA = '919115963966';
export const PHONE_DISPLAY = '+91 91159 63966';
export const SOCIAL = {
  instagram: 'https://www.instagram.com/askmukul_',
  facebook: 'https://www.facebook.com/',   // TODO: replace with the real Facebook page URL
  youtube: 'https://www.youtube.com/',     // TODO: replace with the real YouTube channel URL
};
export const ADDRESS_LINES = ['905, Signature Tower 1', 'SG Highway', 'Ahmedabad, Gujarat, India'];
export const ADDRESS = ADDRESS_LINES.join(', ');
export const MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Signature Tower 1, SG Highway, Ahmedabad');
export const waLink = (t = 'Hello Mukul, I would like to know more about your property opportunities.') =>
  `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

const WaIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.6 1.5 5.6 1.5 6.9 0 12.6-5.6 12.6-12.5S22.9 3 16 3zm6.6 17.7c-.3.8-1.7 1.5-2.3 1.6-.6.1-1.3.1-2.1-.1-.5-.2-1.1-.4-1.9-.8-3.300-1.400-5.400-4.700-5.600-4.900-.2-.2-1.300-1.700-1.300-3.200s.8-2.300 1.100-2.600c.3-.3.600-.4.800-.4h.6c.2 0 .5-.1.7.5l1 2.400c.1.200.1.400 0 .6l-.4.600-.5.600c-.2.200-.4.400-.2.800.2.400 1 1.600 2.100 2.600 1.400 1.200 2.600 1.600 3 1.800.4.200.6.200.8-.1l1.100-1.300c.3-.3.500-.3.800-.2l2.400 1.100c.3.200.5.300.6.400.1.200.1.800-.2 1.500z" />
  </svg>
);

export function Socials() {
  const items = [
    ['Instagram', SOCIAL.instagram, <Icon key="i" name="instagram" size={20} />, 'ig'],
    ['Facebook', SOCIAL.facebook, <FacebookIcon key="f" />, 'fb'],
    ['YouTube', SOCIAL.youtube, <YouTubeIcon key="y" />, 'yt'],
    ['WhatsApp', waLink(), <WaIcon key="w" />, 'wa2'],
  ];
  return (
    <div className="socials">
      {items.map(([n, h, ic, c]) => (
        <a key={n} href={h} target="_blank" rel="noopener" aria-label={n} title={n} className={'soc ' + c}>{ic}</a>
      ))}
    </div>
  );
}

export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a8821c" /><stop offset=".45" stopColor="#f0d77a" /><stop offset="1" stopColor="#d4af37" /></linearGradient>
        <linearGradient id="gN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fbf55" /><stop offset="1" stopColor="#0f6b26" /></linearGradient>
        <symbol id="logo" viewBox="0 0 100 100">
          <path d="M36 6h8v30h-8zM47 2h8v34h-8zM58 8h7v28h-7z" fill="url(#gN)" />
          <path d="M10 82V28l40 34 40-34v54H72V54L50 74 28 54v28z" fill="url(#gG)" />
          <path d="M8 90C40 96 78 84 94 58C80 80 44 90 8 90z" fill="url(#gN)" />
        </symbol>
      </defs>
    </svg>
  );
}

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <span className="tb-l"><Icon name="pin" size={14} /> 905, Signature Tower 1, SG Highway, Ahmedabad &nbsp;•&nbsp; Free consultation &amp; site-visit guidance</span>
        <span className="tb-r">
          <a href={`tel:+${WA}`}><Icon name="phone" size={14} /> {PHONE_DISPLAY}</a>
          <a href={waLink()} target="_blank" rel="noopener"><WaIcon size={14} /> WhatsApp us</a>
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" style={{ backgroundImage: 'url(/img/glass.jpg)' }} />
      <div className="container">
        <div>
          <span className="pill"><i /> Trusted Property Partner</span>
          <h1>Smart Investment,<br /><span className="g">Secure Future.</span></h1>
          <p>
            Land, plotting and infrastructure-led investments guided by <strong style={{ color: '#fff' }}>Mukul Anand</strong> —
            29+ years of hands-on real estate experience, from Ahmedabad to Dholera SIR.
          </p>
          <div className="cta">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa"><WaIcon /> Chat on WhatsApp</a>
            <a href="/#contact" className="btn btn-gold">Book Free Consultation →</a>
          </div>
          <ul className="chips">
            <li>✓ Verified documentation</li>
            <li>✓ Site-visit support</li>
            <li>✓ No-pressure advice</li>
          </ul>
          <div className="hero-stats">
            <div><b>29+</b><span>YEARS EXPERIENCE</span></div>
            <div><b>SIR</b><span>DHOLERA SPECIALIST</span></div>
            <div><b>1:1</b><span>PERSONAL GUIDANCE</span></div>
          </div>
        </div>
        <div className="portrait">
          <div className="frame"><img src="/mukul.jpg" alt="Mukul Anand, Director – Mukul Infra & Developers" fetchPriority="high" /></div>
          <div className="badge b1"><div className="ic"><Icon name="building" size={20} /></div><div><b>Mukul Anand</b>Director &amp; Investor Consultant</div></div>
          <div className="badge b2"><div className="ic"><Icon name="trend" size={20} /></div><div><b>Smart Cities</b>Infrastructure Growth</div></div>
        </div>
      </div>
    </section>
  );
}

export function Strip() {
  const items = ['Real Estate Development', 'Land & Plotting', 'Investment Solutions', 'Dholera SIR', 'Trust & Reliability', 'Smart Cities', 'Infrastructure'];
  const row = [...items, ...items];
  return (
    <div className="strip" aria-hidden="true">
      <div className="marquee">{row.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}

export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-img rv">
          <img src="/mukul.jpg" alt="Mukul Anand portrait" loading="lazy" />
          <div className="years"><b>29+</b><small>Years of Experience</small></div>
        </div>
        <div className="rv d1">
          <span className="eyebrow">About Mukul Anand</span>
          <h2 className="title">Nearly three decades of <em>trust</em> in land &amp; infrastructure.</h2>
          <p className="lead" style={{ marginBottom: 18 }}>
            Mukul Anand is the Director of Mukul Infra &amp; Developers — an entrepreneur, developer and investor consultant who has spent 29+ years in real estate helping families and investors make confident, well-researched decisions.
          </p>
          <blockquote className="quote">
            “Real estate isn’t about buying property — it’s about building the future. I only recommend what I’d be comfortable investing in myself.”
            <cite>— Mukul Anand</cite>
          </blockquote>
          <ul className="checks">
            <li>Verified, documented land</li><li>Ground-level site knowledge</li>
            <li>Honest, long-term advice</li><li>End-to-end investor support</li>
            <li>Infrastructure-led focus</li><li>Collaborations &amp; partnerships</li>
          </ul>
          <a href="/#contact" className="btn btn-green">Talk to Mukul</a>
        </div>
      </div>
    </section>
  );
}

const services = [
  ['land.jpg', 'Land & Plotting', 'Carefully vetted plots and land parcels in high-potential locations with clear titles and transparent paperwork.'],
  ['apartment.jpg', 'Real Estate Development', 'Planned, compliant residential and commercial development built for long-term value and quality.'],
  ['keys.jpg', 'Investment Advisory', 'Personalised guidance on where, when and how much to invest — matched to your goals and risk appetite.'],
  ['glass.jpg', 'Smart City Opportunities', 'Early access to infrastructure-led growth zones such as Dholera SIR, expressways and industrial hubs.'],
  ['towers.jpg', 'Commercial & Business', 'Joint ventures, channel partnerships and developer collaborations for ambitious infrastructure projects.'],
  ['villa.jpg', 'Residential Homes & Villas', 'Help finding the right home or villa — with legal checks and after-sales support handled end-to-end.'],
];

export function Services() {
  return (
    <section className="services" id="services">
      <div className="container center">
        <span className="eyebrow rv">What We Do</span>
        <h2 className="title rv">Complete property &amp; investment <em>solutions</em></h2>
        <p className="lead rv">Everything you need to invest in land and real estate with clarity — from discovery to documentation.</p>
        <div className="grid-3" style={{ textAlign: 'left' }}>
          {services.map(([img, t, d], i) => (
            <article className={`card pcard rv d${i % 3}`} key={t}>
              <div className="cimg"><img src={`/img/${img}`} alt={t} loading="lazy" /></div>
              <div className="cbody">
                <h3>{t}</h3>
                <p>{d}</p>
                <a className="more" href={waLink(`Hello Mukul, I'm interested in: ${t}`)} target="_blank" rel="noopener">Ask on WhatsApp →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Dholera() {
  return (
    <section className="dholera dark" id="dholera">
      <div className="container">
        <div className="rv">
          <span className="eyebrow">Featured Focus</span>
          <h2 className="title">Dholera SIR — India&apos;s <em style={{ color: 'var(--gold-2)' }}>next growth story</em></h2>
          <p className="lead">Dholera Special Investment Region in Gujarat is envisioned as India&apos;s first greenfield smart city. Mukul tracks its progress on the ground and helps investors understand the opportunity — not just the hype.</p>
          <div className="d-list">
            {[['01', 'Airport & Connectivity', 'Dholera International Airport and expressway links shaping regional access.'],
              ['02', 'Global Industry Presence', 'Industrial and manufacturing hubs attracting large companies to the region.'],
              ['03', 'Planned Smart Infrastructure', 'Utilities, roads, water and green planning designed from day one.']].map(([n, h, p]) => (
              <div className="d-item" key={n}><span className="n">{n}</span><div><h4>{h}</h4><p>{p}</p></div></div>
            ))}
          </div>
          <a href={waLink('Hello Mukul, I want guidance on Dholera SIR investment.')} target="_blank" rel="noopener" className="btn btn-gold">Get Dholera Guidance on WhatsApp →</a>
          {' '}<a href="/dholera" className="btn btn-ghost">Dholera guide: TP1–TP6, villages, infrastructure</a>
        </div>
        <div className="map-card rv d2" style={{ backgroundImage: 'linear-gradient(160deg,rgba(13,42,85,.86),rgba(7,19,39,.95)),url(/img/glass.jpg)', backgroundSize: 'cover' }}>
          <svg className="net" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g stroke="rgba(212,175,55,.25)" fill="none"><circle cx="200" cy="250" r="60" /><circle cx="200" cy="250" r="120" /><circle cx="200" cy="250" r="180" /><path d="M20 250h360M200 40v420M70 120l260 260M330 120L70 380" /></g>
            <g fill="#2fbf55"><circle cx="200" cy="250" r="7" /><circle cx="120" cy="170" r="4" /><circle cx="290" cy="180" r="4" /><circle cx="130" cy="340" r="4" /><circle cx="300" cy="330" r="4" /></g>
            <circle cx="200" cy="250" r="7" fill="none" stroke="#2fbf55"><animate attributeName="r" values="7;34" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;0" dur="2.4s" repeatCount="indefinite" /></circle>
          </svg>
          <span className="map-tag">Smart City · Gujarat</span>
          <h3>Dholera SIR</h3>
          <p>Smart city, airport, industrial corridors and green infrastructure — where the next wave of growth is being planned.</p>
          <div className="map-foot">
            <div><b>Airport</b><span>Aviation hub</span></div>
            <div><b>Industry</b><span>Global players</span></div>
            <div><b>Smart</b><span>Green planning</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const tiles = [
    ['land.jpg', 'Plots & Farmland', 'g-a'], ['villa.jpg', 'Villas & Homes', 'g-b'],
    ['towers.jpg', 'Commercial', 'g-c'], ['modern.jpg', 'Modern Living', 'g-d'], ['apartment.jpg', 'Apartments', 'g-e'],
  ];
  return (
    <section id="portfolio">
      <div className="container center">
        <span className="eyebrow rv">Property Types</span>
        <h2 className="title rv">Opportunities across <em>every segment</em></h2>
        <p className="lead rv">From land parcels to premium homes and commercial space — we help you find the right fit.</p>
        <div className="mosaic">
          {tiles.map(([img, t, c], i) => (
            <a href="/#contact" className={`tile ${c} rv d${i % 3}`} key={t}>
              <img src={`/img/${img}`} alt={t} loading="lazy" />
              <span>{t}<i>Enquire →</i></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  const items = [
    ['shield', 'Title Verification', 'Ownership chain and sale-deed history checked before we recommend anything.'],
    ['file', 'Clear Documentation', 'Encumbrance, land records and approvals reviewed with you — in plain language.'],
    ['pin', 'Site Inspection', 'We encourage you to see the land and surroundings in person before you commit.'],
    ['scale', 'Legal Clarity', 'Registry and paperwork support so there are no surprises after purchase.'],
    ['chat', 'Honest Advice', 'Realistic timelines and risks shared upfront — never guaranteed-return promises.'],
    ['users', 'After-Sales Support', 'We stay in touch long after registration, for the long-term relationship.'],
  ];
  return (
    <section className="trust dark" id="trust">
      <div className="container center">
        <span className="eyebrow rv">Our Trust Promise</span>
        <h2 className="title rv">Investing with <em style={{ color: 'var(--gold-2)' }}>confidence</em>, not guesswork</h2>
        <p className="lead rv">A buying decision this big deserves a careful process. Here is what we check, every time.</p>
        <div className="trust-grid">
          {items.map(([ic, t, d], i) => (
            <div className={`t-card rv d${i % 3}`} key={t}><span className="t-ic"><Icon name={ic} size={26} /></span><h4>{t}</h4><p>{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process">
      <div className="container center">
        <span className="eyebrow rv">How It Works</span>
        <h2 className="title rv">A simple, <em>transparent</em> investment journey</h2>
        <p className="lead rv">Four clear steps from your first conversation to a secure registry.</p>
        <div className="steps">
          {[['Discover', 'Share your goals, budget and timeline in a free consultation.'],
            ['Shortlist', 'We present verified options with honest pros, cons and growth outlook.'],
            ['Verify', 'Site visit, title checks and documentation review before you commit.'],
            ['Secure', 'Smooth registration and after-sales support for your investment.']].map(([t, p], i) => (
            <div className={`step rv d${i}`} key={t}><div className="no">{i + 1}</div><h4>{t}</h4><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="ctaband">
      <div className="container">
        <div>
          <h2>Ready to explore your next investment?</h2>
          <p>Talk to Mukul directly — get honest, no-pressure guidance.</p>
        </div>
        <div className="cta-btns">
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa"><WaIcon /> WhatsApp Now</a>
          <a href={`tel:+${WA}`} className="btn btn-ghost"><Icon name="phone" size={18} /> Call {PHONE_DISPLAY}</a>
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  const reels = [['r1', 'Reel', 'Dholera Airport — ground update'], ['r2', 'Reel', 'Adani Hub ki baat kare'], ['r3', 'Post', 'Real leaders don’t just see opportunity — they build futures'], ['r4', 'Reel', 'Real estate isn’t about buying property']];
  return (
    <section className="dark" id="insights">
      <div className="container center">
        <span className="eyebrow rv">Follow @askmukul_</span>
        <h2 className="title rv">Insights from the <em style={{ color: 'var(--gold-2)' }}>field</em></h2>
        <p className="lead rv">Short videos and market notes on Dholera SIR, Adani Hub, smart cities and smart investing — shared regularly on Instagram.</p>
        <div className="reels" style={{ textAlign: 'left' }}>
          {reels.map(([c, k, t], i) => (
            <a key={t} className={`reel ${c} rv d${i}`} href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener"><span className="play">▶</span><small>{k}</small><h4>{t}</h4></a>
          ))}
        </div>
        <div className="ig-follow"><a className="btn btn-ghost" href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener">Follow on Instagram ↗</a></div>
      </div>
    </section>
  );
}

const faqs = [
  ['What is Dholera SIR and why are investors interested?', 'Dholera Special Investment Region in Gujarat is a planned greenfield smart city with an international airport, expressway connectivity and industrial development. Investors look at it for its long-term, infrastructure-led growth potential.'],
  ['Is real estate investment safe? How do you reduce risk?', 'No investment is risk-free and returns are never guaranteed. We reduce risk through title verification, approvals checks, site visits and honest discussion of timelines — so you invest with open eyes.'],
  ['Do you offer site visits?', 'Yes. We encourage every investor to see the land and surrounding infrastructure first-hand. Book a consultation and we will arrange the visit.'],
  ['What is the minimum budget to start?', 'It depends on the location and project. Share your budget in the enquiry form or on WhatsApp and we will suggest suitable options.'],
  ['Can I partner or collaborate with Mukul Infra?', 'Absolutely. We welcome developers, channel partners and business collaborators. Reach out via the contact form or WhatsApp.'],
];

export function Faq() {
  return (
    <section className="services" id="faq">
      <div className="container center">
        <span className="eyebrow rv">FAQ</span>
        <h2 className="title rv">Questions investors <em>ask</em></h2>
        <div className="faq-wrap" style={{ textAlign: 'left' }}>
          {faqs.map(([q, a]) => <details className="rv" key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="rv">
          <span className="eyebrow" style={{ color: 'var(--gold-2)' }}>Get In Touch</span>
          <h2 className="title" style={{ color: '#fff' }}>Let&apos;s build your <em style={{ color: 'var(--green-2)' }}>secure future</em>.</h2>
          <p className="lead" style={{ color: '#aab8d3' }}>Book a free consultation with Mukul Anand. Tell us what you&apos;re looking for and we&apos;ll respond personally — usually the same day.</p>
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa" style={{ marginTop: 24 }}><WaIcon /> Start a WhatsApp chat</a>
          <div className="c-list">
            <div className="c-item"><div className="ci"><Icon name="phone" /></div><div><small>Call / WhatsApp</small><a href={`tel:+${WA}`}>{PHONE_DISPLAY}</a></div></div>
            <div className="c-item"><div className="ci"><Icon name="mail" /></div><div><small>Email</small><a href="mailto:info@mukulinfra.com">info@mukulinfra.com</a></div></div>
            <div className="c-item"><div className="ci"><Icon name="pin" /></div><div><small>Office</small><a href={MAP_LINK} target="_blank" rel="noopener">{ADDRESS_LINES[0]}, {ADDRESS_LINES[1]},<br />{ADDRESS_LINES[2]} <span className="mp">· View on map ↗</span></a></div></div>
            <div className="c-item"><div className="ci"><Icon name="instagram" /></div><div><small>Instagram</small><a href={SOCIAL.instagram} target="_blank" rel="noopener">@askmukul_</a></div></div>
          </div>
          <Socials />
          <div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="f-grid">
          <div>
            <img className="f-logo" src="/logo.jpg" alt="Mukul Infra & Developers – Trusted Property Partner" />
            <p className="t">Trusted Property Partner. Smart Investment, Secure Future.</p>
            <Socials />
          </div>
          <div><h5>Company</h5><ul><li><a href="/#about">About</a></li><li><a href="/#services">Services</a></li><li><a href="/#trust">Trust Promise</a></li><li><a href="/#testimonials">Testimonials</a></li><li><a href="/#faq">FAQ</a></li></ul></div>
          <div><h5>Focus</h5><ul><li><a href="/dholera">Dholera SIR</a></li><li><a href="/projects">All Projects</a></li><li><a href="/dholera/town-planning">Town Planning TP1–TP6</a></li><li><a href="/projects?loc=dubai">Dubai Projects</a></li><li><a href="/#process">Our Process</a></li></ul></div>
          <div><h5>Connect</h5><ul><li><a href={`tel:+${WA}`}>{PHONE_DISPLAY}</a></li><li><a href="mailto:info@mukulinfra.com">info@mukulinfra.com</a></li><li><a href={SOCIAL.instagram} target="_blank" rel="noopener">Instagram</a></li><li><a href={SOCIAL.facebook} target="_blank" rel="noopener">Facebook</a></li><li><a href={SOCIAL.youtube} target="_blank" rel="noopener">YouTube</a></li><li><a href={MAP_LINK} target="_blank" rel="noopener">905, Signature Tower 1,<br />SG Highway, Ahmedabad</a></li></ul></div>
        </div>
        <p className="disclaimer">Disclaimer: Real estate investments are subject to market risks. Information on this website is for general guidance only and does not constitute financial advice or a guarantee of returns. Images are for representation only. Please verify all details, approvals and documents independently before investing.</p>
        <div className="f-bot"><span>© {new Date().getFullYear()} Mukul Infra &amp; Developers. All rights reserved.</span><span>Ahmedabad, Gujarat, India</span></div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  return (
    <>
      <a className="wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <span className="wa-tip">Chat with Mukul</span>
        <WaIcon size={32} />
      </a>
      <div className="mbar">
        <a href={`tel:+${WA}`}><Icon name="phone" size={18} /> Call</a>
        <a href={waLink()} target="_blank" rel="noopener" className="m-wa"><WaIcon size={18} /> WhatsApp</a>
        <a href="/#contact"><Icon name="edit" size={18} /> Enquire</a>
      </div>
    </>
  );
}
