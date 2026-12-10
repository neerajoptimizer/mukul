import ContactForm from './ContactForm';

export function Defs(){return (
<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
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
);}

export function Main(){return (
<>
{ /* HERO */ }
<section className="hero" id="home">
  <div className="container">
    <div>
      <span className="pill"><i /> Trusted Property Partner</span>
      <h1>Smart Investment,<br /><span className="g">Secure Future.</span><br /><span className="gr">Build Wealth</span> in Land.</h1>
      <p>Real estate developer &amp; investor consultant with <strong style={{ color: "#fff" }}>29+ years</strong> of experience. Mukul Anand guides you towards high-growth land, plotting and infrastructure opportunities &mdash; from Dholera SIR to emerging smart cities.</p>
      <div className="cta">
        <a href="#contact" className="btn btn-gold">Book Free Consultation &rarr;</a>
        <a href="#dholera" className="btn btn-ghost">Explore Dholera SIR</a>
      </div>
      <div className="hero-stats">
        <div><b>29+</b><span>YEARS IN REAL ESTATE</span></div>
        <div><b>SIR</b><span>DHOLERA SPECIALIST</span></div>
        <div><b>100%</b><span>TRANSPARENT ADVICE</span></div>
      </div>
    </div>
    <div className="portrait">
      <div className="frame"><img src="/mukul.jpg" alt="Mukul Anand, Director – Mukul Infra & Developers" fetchpriority="high" /></div>
      <div className="badge b1"><div className="ic">&#127961;&#65039;</div><div><b>Mukul Anand</b>Director &amp; Investor Consultant</div></div>
      <div className="badge b2"><div className="ic">&#128200;</div><div><b>Smart Cities</b>Infrastructure Growth</div></div>
    </div>
  </div>
  <svg className="skyline" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path fill="#0f2447" d="M0 160V110h40V80h30v30h30V50h40v60h30V90h40v70h30V70h36v90h40V100h30V60h44v100h30V90h40v70h40V40h36v120h30V100h40V70h30v90h40V110h30V30h40v130h30V90h36v70h40V60h30v100h40V100h30V80h40v80h30V50h40v110h30V110h40V70h36v90h40V90h30v70z" opacity=".7" /></svg>
</section>

<div className="strip">
  <div className="container">
    <span>Real Estate Development</span><span>Land &amp; Plotting</span><span>Investment Solutions</span><span>Dholera SIR</span><span>Trust &amp; Reliability</span>
  </div>
</div>

{ /* ABOUT */ }
<section className="about" id="about">
  <div className="container">
    <div className="about-img rv">
      <img src="/mukul.jpg" alt="Mukul Anand portrait" loading="lazy" />
      <div className="years"><b>29+</b><small>Years of Experience</small></div>
    </div>
    <div className="rv d1">
      <span className="eyebrow">About Mukul Anand</span>
      <h2 className="title">Nearly three decades of <em>trust</em> in land &amp; infrastructure.</h2>
      <p className="lead" style={{ marginBottom: 18 }}>Mukul Anand is the Director of Mukul Infra &amp; Developers &mdash; an entrepreneur, developer and investor consultant who has spent 29+ years in real estate, helping families and investors make confident, well-researched decisions.</p>
      <p>From his roots in Chapra, Bihar to national infrastructure corridors, Mukul focuses on one idea: real estate isn&apos;t just about buying property &mdash; it&apos;s about building the future. Today he shares ground-level insights on Dholera SIR, Smart Cities and large-scale infrastructure with a growing community of investors.</p>
      <ul className="checks">
        <li>Verified, documented land</li>
        <li>Ground-level site knowledge</li>
        <li>Honest, long-term advice</li>
        <li>End-to-end investor support</li>
        <li>Focus on infrastructure-led growth</li>
        <li>Collaborations &amp; partnerships</li>
      </ul>
      <div style={{ display: "flex", gap: 30, alignItems: "center", flexWrap: "wrap" }}>
        <a href="#contact" className="btn btn-green">Talk to Mukul</a>
        <div className="sign">Mukul Anand<small>Director, Mukul Infra &amp; Developers</small></div>
      </div>
    </div>
  </div>
</section>

{ /* SERVICES */ }
<section className="services" id="services">
  <div className="container center">
    <span className="eyebrow rv">What We Do</span>
    <h2 className="title rv">Complete property &amp; investment <em>solutions</em></h2>
    <p className="lead rv">Everything you need to invest in land and real estate with clarity &mdash; from discovery to documentation.</p>
    <div className="grid-3" style={{ textAlign: "left" }}>
      <article className="card rv">
        <div className="ico"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01" /></svg></div>
        <h3>Real Estate Development</h3>
        <p>Planned, compliant development of residential and commercial projects built for long-term value and quality.</p>
        <a className="more" href="#contact">Enquire &rarr;</a>
      </article>
      <article className="card rv d1">
        <div className="ico"><svg viewBox="0 0 24 24"><path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3zM9 4v13M15 7v13" /></svg></div>
        <h3>Land &amp; Plotting</h3>
        <p>Carefully vetted plots and land parcels in high-potential locations, with clear titles and transparent paperwork.</p>
        <a className="more" href="#contact">Enquire &rarr;</a>
      </article>
      <article className="card rv d2">
        <div className="ico"><svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg></div>
        <h3>Investment Advisory</h3>
        <p>Personalised guidance on where, when and how much to invest &mdash; matched to your goals, budget and risk appetite.</p>
        <a className="more" href="#contact">Enquire &rarr;</a>
      </article>
      <article className="card rv">
        <div className="ico"><svg viewBox="0 0 24 24"><path d="M12 2l9 4v6c0 5-4 9-9 10-5-1-9-5-9-10V6z" /><path d="M8.5 12l2.5 2.5L16 9.5" /></svg></div>
        <h3>Due Diligence &amp; Legal Clarity</h3>
        <p>Title verification, approvals and documentation support so every purchase is safe, secure and fully transparent.</p>
        <a className="more" href="#contact">Enquire &rarr;</a>
      </article>
      <article className="card rv d1">
        <div className="ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg></div>
        <h3>Smart City Opportunities</h3>
        <p>Early access to infrastructure-led growth zones such as Dholera SIR, expressway corridors and industrial hubs.</p>
        <a className="more" href="#dholera">Learn more &rarr;</a>
      </article>
      <article className="card rv d2">
        <div className="ico"><svg viewBox="0 0 24 24"><path d="M7 11l4-4 3 3 4-4M3 21l4-5M7 14l3 3 4-4 4 4M12 20l3 1 6-6" /></svg></div>
        <h3>Business &amp; Collaborations</h3>
        <p>Joint ventures, channel partnerships and developer collaborations for ambitious infrastructure projects.</p>
        <a className="more" href="#contact">Partner with us &rarr;</a>
      </article>
    </div>
  </div>
</section>

{ /* DHOLERA */ }
<section className="dholera dark" id="dholera">
  <div className="container">
    <div className="rv">
      <span className="eyebrow">Featured Focus</span>
      <h2 className="title">Dholera SIR &mdash; India&apos;s <em style={{ color: "var(--gold-2)" }}>next growth story</em></h2>
      <p className="lead">Dholera Special Investment Region in Gujarat is envisioned as India&apos;s first greenfield smart city. Mukul tracks its progress on the ground and helps investors understand the opportunity &mdash; not just the hype.</p>
      <div className="d-list">
        <div className="d-item"><span className="n">01</span><div><h4>Airport &amp; Connectivity</h4><p>Dholera International Airport and expressway links shaping regional access.</p></div></div>
        <div className="d-item"><span className="n">02</span><div><h4>Global Industry Presence</h4><p>Industrial and manufacturing hubs attracting large companies to the region.</p></div></div>
        <div className="d-item"><span className="n">03</span><div><h4>Planned Smart Infrastructure</h4><p>Utilities, roads, water and green planning designed from day one.</p></div></div>
      </div>
      <a href="#contact" className="btn btn-gold">Get Dholera Investment Guidance &rarr;</a>
    </div>
    <div className="map-card rv d2">
      <svg className="net" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="rgba(212,175,55,.25)" fill="none">
          <circle cx="200" cy="250" r="60" /><circle cx="200" cy="250" r="120" /><circle cx="200" cy="250" r="180" />
          <path d="M20 250h360M200 40v420M70 120l260 260M330 120L70 380" />
        </g>
        <g fill="#2fbf55"><circle cx="200" cy="250" r="7" /><circle cx="120" cy="170" r="4" /><circle cx="290" cy="180" r="4" /><circle cx="130" cy="340" r="4" /><circle cx="300" cy="330" r="4" /></g>
        <circle cx="200" cy="250" r="7" fill="none" stroke="#2fbf55"><animate attributeName="r" values="7;34" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;0" dur="2.4s" repeatCount="indefinite" /></circle>
      </svg>
      <span className="map-tag">Smart City &middot; Gujarat</span>
      <h3>Dholera SIR</h3>
      <p>Smart city, airport, industrial corridors and green infrastructure &mdash; where the next wave of growth is being planned.</p>
      <div className="map-foot">
        <div><b>Airport</b><span>Aviation hub</span></div>
        <div><b>Industry</b><span>Global players</span></div>
        <div><b>Smart</b><span>Green planning</span></div>
      </div>
    </div>
  </div>
</section>

{ /* NUMBERS */ }
<div className="numbers">
  <div className="container">
    <div><b data-count="29" data-suffix="+">0</b><span>Years Experience</span></div>
    <div><b>SIR</b><span>Dholera Focus</span></div>
    <div><b data-count="100" data-suffix="%">0</b><span>Documented Deals</span></div>
    <div><b>1:1</b><span>Personal Guidance</span></div>
  </div>
</div>

{ /* PROCESS */ }
<section id="process">
  <div className="container center">
    <span className="eyebrow rv">How It Works</span>
    <h2 className="title rv">A simple, <em>transparent</em> investment journey</h2>
    <p className="lead rv">Four clear steps from your first conversation to a secure registry.</p>
    <div className="steps">
      <div className="step rv"><div className="no">1</div><h4>Discover</h4><p>Share your goals, budget and timeline in a free consultation.</p></div>
      <div className="step rv d1"><div className="no">2</div><h4>Shortlist</h4><p>We present verified options with honest pros, cons and growth outlook.</p></div>
      <div className="step rv d2"><div className="no">3</div><h4>Verify</h4><p>Site visit, title checks and documentation review before you commit.</p></div>
      <div className="step rv d3"><div className="no">4</div><h4>Secure</h4><p>Smooth registration and after-sales support for your investment.</p></div>
    </div>
  </div>
</section>

{ /* WHY */ }
<section className="why" id="why">
  <div className="container">
    <div className="rv">
      <span className="eyebrow">Why Mukul Infra</span>
      <h2 className="title">Experience you can <em>rely</em> on.</h2>
      <p className="lead">Property decisions are some of the biggest of your life. We combine decades of field experience with transparent communication so you invest with confidence.</p>
      <div style={{ marginTop: 30 }}><a href="#contact" className="btn btn-gold">Start Your Journey &rarr;</a></div>
    </div>
    <div className="why-grid">
      <div className="card rv"><h3>&#128737;&#65039; Trust First</h3><p>Reputation built over 29+ years, one honest client at a time.</p></div>
      <div className="card rv d1"><h3>&#128205; On-Ground Insight</h3><p>Regular site visits and real updates from the field.</p></div>
      <div className="card rv d2"><h3>&#128202; Data-Led Advice</h3><p>Recommendations based on infrastructure, not hype.</p></div>
      <div className="card rv d3"><h3>&#129309; Lifelong Relationship</h3><p>We stay with you long after the registry is done.</p></div>
    </div>
  </div>
</section>

{ /* INSIGHTS */ }
<section className="dark" id="insights">
  <div className="container center">
    <span className="eyebrow rv">Follow @askmukul_</span>
    <h2 className="title rv">Insights from the <em style={{ color: "var(--gold-2)" }}>field</em></h2>
    <p className="lead rv">Short videos and market notes on Dholera SIR, Adani Hub, smart cities and smart investing &mdash; shared regularly on Instagram.</p>
    <div className="reels" style={{ textAlign: "left" }}>
      <a className="reel r1 rv" href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener"><span className="play">&#9654;</span><small>Reel</small><h4>Dholera Airport &mdash; ground update</h4></a>
      <a className="reel r2 rv d1" href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener"><span className="play">&#9654;</span><small>Reel</small><h4>Adani Hub ki baat kare</h4></a>
      <a className="reel r3 rv d2" href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener"><span className="play">&#9654;</span><small>Post</small><h4>Real leaders don&apos;t just see opportunity &mdash; they build futures</h4></a>
      <a className="reel r4 rv d3" href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener"><span className="play">&#9654;</span><small>Reel</small><h4>Real estate isn&apos;t about buying property</h4></a>
    </div>
    <div className="ig-follow"><a className="btn btn-ghost" href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener">Follow on Instagram ↗</a></div>
  </div>
</section>

{ /* FAQ */ }
<section id="faq">
  <div className="container center">
    <span className="eyebrow rv">FAQ</span>
    <h2 className="title rv">Questions investors <em>ask</em></h2>
    <div className="faq-wrap" style={{ textAlign: "left" }}>
      <details className="rv"><summary>What is Dholera SIR and why are investors interested?</summary><p>Dholera Special Investment Region in Gujarat is a planned greenfield smart city with an international airport, expressway connectivity and industrial development. Investors look at it for its long-term, infrastructure-led growth potential.</p></details>
      <details className="rv"><summary>Is real estate investment safe? How do you reduce risk?</summary><p>No investment is risk-free. We reduce risk through title verification, approvals checks, site visits and honest discussion of timelines &mdash; so you invest with open eyes.</p></details>
      <details className="rv"><summary>Do you offer site visits?</summary><p>Yes. We encourage every investor to see the land and surrounding infrastructure first-hand. Book a consultation and we will arrange the visit.</p></details>
      <details className="rv"><summary>What is the minimum budget to start?</summary><p>It depends on the location and project. Share your budget in the enquiry form and we will suggest suitable options.</p></details>
      <details className="rv"><summary>Can I partner or collaborate with Mukul Infra?</summary><p>Absolutely. We welcome developers, channel partners and business collaborators. Reach out via the contact form or WhatsApp.</p></details>
    </div>
  </div>
</section>
</>
);}

export function Contact(){return (
<>
{ /* CONTACT */ }
<section className="contact" id="contact">
  <div className="container">
    <div className="rv">
      <span className="eyebrow" style={{ color: "var(--gold-2)" }}>Get In Touch</span>
      <h2 className="title" style={{ color: "#fff" }}>Let&apos;s build your <em style={{ color: "var(--green-2)" }}>secure future</em>.</h2>
      <p className="lead" style={{ color: "#aab8d3" }}>Book a free consultation with Mukul Anand. Tell us what you&apos;re looking for and we&apos;ll respond personally.</p>
      <div className="c-list">
        <div className="c-item"><div className="ci">&#128222;</div><div><small>Call / WhatsApp</small><a href="tel:+918876543210">+91 88765 43210</a></div></div>
        <div className="c-item"><div className="ci">&#9993;&#65039;</div><div><small>Email</small><a href="mailto:info@mukulinfra.com">info@mukulinfra.com</a></div></div>
        <div className="c-item"><div className="ci">&#128205;</div><div><small>Office</small><span>Chapra, Bihar, India</span></div></div>
        <div className="c-item"><div className="ci">&#128248;</div><div><small>Instagram</small><a href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener">@askmukul_</a></div></div>
      </div>
    </div>
    <ContactForm />
  </div>
</section>
</>
);}

export function Footer(){return (
<>
<footer>
  <div className="container">
    <div className="f-grid">
      <div>
        <a href="#home" className="brand"><svg><use href="#logo" /></svg><div><b>MUKUL <span>INFRA</span></b><small>&amp; Developers</small></div></a>
        <p className="t">Trusted Property Partner. Smart Investment, Secure Future.</p>
      </div>
      <div><h5>Company</h5><ul><li><a href="#about">About</a></li><li><a href="#services">Services</a></li><li><a href="#process">Process</a></li><li><a href="#faq">FAQ</a></li></ul></div>
      <div><h5>Focus</h5><ul><li><a href="#dholera">Dholera SIR</a></li><li><a href="#services">Land &amp; Plotting</a></li><li><a href="#services">Investment Advisory</a></li></ul></div>
      <div><h5>Connect</h5><ul><li><a href="tel:+918876543210">+91 88765 43210</a></li><li><a href="mailto:info@mukulinfra.com">info@mukulinfra.com</a></li><li><a href="https://www.instagram.com/askmukul_" target="_blank" rel="noopener">Instagram</a></li></ul></div>
    </div>
    <p className="disclaimer">Disclaimer: Real estate investments are subject to market risks. Information on this website is for general guidance only and does not constitute financial advice or a guarantee of returns. Please verify all details, approvals and documents independently before investing.</p>
    <div className="f-bot"><span>&copy; {new Date().getFullYear()} Mukul Infra &amp; Developers. All rights reserved.</span><span>Chapra, Bihar, India</span></div>
  </div>
</footer>
</>
);}

export function WhatsApp(){return (
<>
<a className="wa" href="https://wa.me/918876543210?text=Hello%20Mukul%2C%20I%20would%20like%20to%20know%20more%20about%20your%20property%20opportunities." target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
  <svg viewBox="0 0 32 32"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.6 1.5 5.6 1.5 6.9 0 12.6-5.6 12.6-12.5S22.900 3 16 3zm6.600 17.700c-.3.8-1.700 1.500-2.300 1.600-.6.100-1.300.100-2.100-.100-.5-.200-1.100-.400-1.900-.800-3.300-1.400-5.400-4.700-5.600-4.900-.2-.2-1.300-1.700-1.300-3.200s.8-2.300 1.100-2.600c.3-.3.600-.4.800-.4h.6c.2 0 .5-.1.700.5l1 2.400c.1.200.1.400 0 .6l-.4.600-.5.600c-.2.200-.4.400-.2.800.2.400 1 1.600 2.100 2.600 1.400 1.200 2.600 1.600 3 1.800.4.200.6.200.8-.1l1.100-1.300c.3-.3.500-.3.800-.2l2.400 1.100c.3.200.5.300.6.400.1.200.1.800-.2 1.500z" /></svg>
</a>
</>
);}
