'use client';
import { useRef, useState, useEffect } from 'react';
import { testimonials } from '../data/testimonials';

const Star = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#d4af37" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.200 6.900L12 17.800 5.800 21.100 7 14.200 2 9.300l6.900-1z" /></svg>
);

export default function Testimonials() {
  const track = useRef(null);
  const [i, setI] = useState(0);
  const go = (n) => {
    const el = track.current; if (!el) return;
    const idx = (n + testimonials.length) % testimonials.length;
    const card = el.children[idx];
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
    setI(idx);
  };
  useEffect(() => {
    const el = track.current; if (!el) return;
    const on = () => {
      const w = el.children[0].getBoundingClientRect().width + 24;
      setI(Math.round(el.scrollLeft / w));
    };
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);

  return (
    <section className="testi" id="testimonials">
      <div className="container center">
        <span className="eyebrow rv">Client Stories</span>
        <h2 className="title rv">What our clients <em>say</em></h2>
        <p className="lead rv">Trust is earned one conversation at a time. Here is how investors describe working with Mukul.</p>
        <div className="t-wrap rv">
          <button className="t-nav prev" aria-label="Previous testimonial" onClick={() => go(i - 1)}>‹</button>
          <div className="t-track" ref={track}>
            {testimonials.map((t) => (
              <figure className="t-item" key={t.text}>
                {t.sample && <span className="t-sample">Sample</span>}
                <span className="qm" aria-hidden="true">“</span>
                <div className="stars" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating }, (_, k) => <Star key={k} />)}</div>
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <span className="av">{t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                  <span><b>{t.name}</b><small>{t.type} · {t.place}</small></span>
                </figcaption>
              </figure>
            ))}
          </div>
          <button className="t-nav next" aria-label="Next testimonial" onClick={() => go(i + 1)}>›</button>
        </div>
        <div className="t-dots">{testimonials.map((_, k) => <button key={k} aria-label={`Go to testimonial ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => go(k)} />)}</div>
      </div>
    </section>
  );
}
