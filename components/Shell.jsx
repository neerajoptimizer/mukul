import Link from 'next/link';
import Navbar from './Navbar';
import Effects from './Effects';
import { Defs, TopBar, Footer, FloatingActions } from './Sections';

export const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://mukulinfra.com'; // set NEXT_PUBLIC_SITE_URL in Vercel

export function Crumbs({ items }) {
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: SITE + it[1] })) };
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {items.map(([n, h], i) => (i < items.length - 1 ? <span key={h}><Link href={h}>{n}</Link> / </span> : <span key={h} aria-current="page">{n}</span>))}
      </nav>
      <JsonLd data={ld} />
    </>
  );
}
export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;

export function PageHero({ eyebrow, title, lead, crumbs, bg, children }) {
  return (
    <header className="page-hero" style={bg ? { backgroundImage: `linear-gradient(160deg,rgba(5,15,34,.92),rgba(10,26,53,.82) 60%,rgba(11,42,82,.75)),url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
      <div className="container">
        <Crumbs items={crumbs} />
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

export default function Shell({ children }) {
  return (
    <>
      <Defs /><TopBar /><Navbar />
      <main>{children}</main>
      <Footer /><FloatingActions /><Effects />
    </>
  );
}
