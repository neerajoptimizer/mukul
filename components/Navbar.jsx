'use client';
import { useEffect, useState } from 'react';

const links = [['/#about', 'About'], ['/projects', 'Projects'], ['/dholera', 'Dholera SIR'], ['/#services', 'Services'], ['/#testimonials', 'Reviews'], ['/#faq', 'FAQ']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => { setScrolled(scrollY > 40); setShowTop(scrollY > 600); };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <header className={'nav' + (scrolled ? ' scrolled' : '')}>
        <div className="container">
          <a href="/" className="brand" aria-label="Mukul Infra & Developers">
            <svg><use href="#logo" /></svg>
            <div><b>MUKUL <span>INFRA</span></b><small>&amp; Developers</small></div>
          </a>
          <button className={'burger' + (open ? ' open' : '')} aria-label="Menu" onClick={() => setOpen(!open)}><span /></button>
          <nav className={'menu' + (open ? ' open' : '')}>
            {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
            <a href="/#contact" className="btn btn-gold" onClick={() => setOpen(false)}>Book Consultation</a>
          </nav>
        </div>
      </header>
      <button className={'top' + (showTop ? ' show' : '')} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
    </>
  );
}
