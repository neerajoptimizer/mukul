import { notFound } from 'next/navigation';
import Shell, { PageHero, JsonLd, SITE } from '../../../components/Shell';
import ContactForm from '../../../components/ContactForm';
import ProjectCard, { ProjectImage } from '../../../components/ProjectCard';
import { published, bySlug, related, formatPrice, show, DEVELOPERS, LOCATIONS, VERIFIED_ON } from '../../../data/projects';
import { waLink } from '../../../components/Sections';

export const dynamicParams = false;
export const generateStaticParams = () => published().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const p = bySlug((await params).slug); if (!p) return {};
  const t = p.metaTitle || `${p.name} – ${p.locality} | Mukul Infra & Developers`;
  return { title: t, description: p.metaDescription || p.short, alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: t, description: p.metaDescription || p.short, url: `/projects/${p.slug}`, type: 'article' } };
}

const Row = ({ k, v }) => <div className="spec"><dt>{k}</dt><dd>{show(v)}</dd></div>;

export default async function ProjectPage({ params }) {
  const p = bySlug((await params).slug); if (!p) notFound();
  const dev = DEVELOPERS[p.developerSlug]; const loc = LOCATIONS.find((l) => l.slug === p.locationSlug);
  const rel = related(p);
  const ld = { '@context': 'https://schema.org', '@type': 'Residence', name: p.name, description: p.short, url: `${SITE}/projects/${p.slug}`,
    address: { '@type': 'PostalAddress', addressLocality: p.locality, addressRegion: p.region, addressCountry: p.country } };
  return (
    <Shell>
      <PageHero bg={p.locationSlug === 'dubai' ? '/img/dubai.jpg' : '/img/modern.jpg'} eyebrow={`${dev?.name} · ${loc?.name}`} title={p.name} lead={p.short}
        crumbs={[['Home', '/'], ['Projects', '/projects'], [loc?.name || 'Location', `/projects?loc=${p.locationSlug}`], [p.name, `/projects/${p.slug}`]]} />
      <section className="pd"><div className="container pd-grid">
        <div>
          <div className="pd-img"><ProjectImage pr={p} large /></div>
          {p.image && <p className="disc">Image: developer’s artist’s impression (AI-generated), for representation only.</p>}
          <h2 className="h2">Overview</h2><p className="body">{p.overview}</p>
          <h2 className="h2">Project specifications</h2>
          <dl className="specs">
            <Row k="Developer" v={dev?.name} /><Row k="Location" v={[p.locality, p.city, p.region, p.country].filter(Boolean).join(', ')} />
            <Row k="Property type" v={p.type} /><Row k="Configurations" v={p.configurations} /><Row k="Size" v={p.size ? `${p.size} ${p.sizeUnit}` : null} />
            <Row k="Starting price" v={formatPrice(p)} /><Row k="Construction status" v={p.status} /><Row k="Launch" v={p.launchDate} /><Row k="Possession / handover" v={p.handover} />
            <Row k="Amenities" v={p.amenities} /><Row k="Nearby landmarks" v={p.nearby} /><Row k="Connectivity" v={p.connectivity} />
            <Row k="Regulatory registration no." v={p.regulatory} /><Row k="Regulatory verification" v={p.regulatoryStatus} />
          </dl>
          {p.priceNote && <p className="note-box">ℹ️ {p.priceNote}</p>}
          <h2 className="h2">Floor plans, master plan & brochure</h2>
          <p className="body">{p.floorPlans.length || p.masterPlan ? '' : 'Floor plans and master plan are available from the developer. '}
            <a className="btn btn-green" href={p.brochure} target="_blank" rel="noopener noreferrer">View official project page / brochure ↗</a></p>
          <h2 className="h2">Location</h2>
          <div className="map"><iframe title={`Map of ${p.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(p.mapQuery || `${p.locality}, ${p.city}`)}&output=embed`} /></div>
          <h2 className="h2">Sources</h2>
          <ul className="srcs">{p.sources.map((s) => <li key={s}><a href={s} target="_blank" rel="noopener noreferrer">{s}</a></li>)}<li>Last verified: {p.lastVerified || VERIFIED_ON}</li></ul>
          <p className="disc">Information is summarised from the developer’s website and may change. This is not an offer or financial advice and no returns are guaranteed. Verify RERA registration, approvals and pricing independently before investing.</p>
        </div>
        <aside className="pd-side">
          <div className="side-card"><b className="price">{formatPrice(p)}</b><small>{p.currency === 'INR' ? 'Developer’s starting price' : 'Contact for payment plan'}</small>
            <a className="btn btn-wa" href={waLink(`Hello Mukul, I'm interested in ${p.name} (${p.locality}). Please share details.`)} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
            <ContactForm subject={p.name} /></div>
        </aside>
      </div></section>
      {rel.length > 0 && <section className="services"><div className="container"><h2 className="title">Related projects</h2><div className="grid-3">{rel.map((r) => <ProjectCard key={r.slug} pr={r} />)}</div></div></section>}
      <JsonLd data={ld} />
    </Shell>
  );
}
