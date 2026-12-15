'use client';
import { useState } from 'react';

export default function ContactForm({ subject = '' }) {
  const [f, setF] = useState({ n: '', p: '', i: 'Dholera SIR', b: 'Below ₹10 Lakh', m: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const text = `Hello Mukul, I'd like a consultation.${subject ? '\nRegarding: ' + subject : ''}\nName: ${f.n}\nPhone: ${f.p}\nInterested in: ${f.i}\nBudget: ${f.b}\nMessage: ${f.m}`;
    window.open('https://wa.me/919115963966?text=' + encodeURIComponent(text), '_blank');
  };
  return (
    <form className="form rv d1" onSubmit={submit}>
      <h3>Book a Free Consultation</h3>
      <p>Fill in your details — we&apos;ll reach out on WhatsApp.</p>
      <div className="row">
        <div className="field"><label htmlFor="n">Full Name</label><input id="n" required placeholder="Your name" value={f.n} onChange={set('n')} /></div>
        <div className="field"><label htmlFor="p">Phone / WhatsApp</label><input id="p" type="tel" required placeholder="+91 …" value={f.p} onChange={set('p')} /></div>
      </div>
      <div className="row">
        <div className="field"><label htmlFor="i">Interested In</label>
          <select id="i" value={f.i} onChange={set('i')}>
            {['Dholera SIR', 'Land & Plotting', 'Real Estate Development', 'Investment Advisory', 'Business Collaboration'].map((x) => <option key={x}>{x}</option>)}
          </select></div>
        <div className="field"><label htmlFor="b">Budget</label>
          <select id="b" value={f.b} onChange={set('b')}>
            {['Below ₹10 Lakh', '₹10 – 25 Lakh', '₹25 – 50 Lakh', '₹50 Lakh – 1 Cr', 'Above ₹1 Cr'].map((x) => <option key={x}>{x}</option>)}
          </select></div>
      </div>
      <div className="field"><label htmlFor="m">Message</label><textarea id="m" rows={3} placeholder="Tell us about your goals…" value={f.m} onChange={set('m')} /></div>
      <button className="btn btn-gold" type="submit">Send via WhatsApp →</button>
      <p className="note">Your details go directly to WhatsApp — nothing is stored on this website.</p>
    </form>
  );
}
