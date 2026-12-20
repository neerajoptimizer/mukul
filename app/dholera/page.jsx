import Link from 'next/link';
import Shell, { PageHero } from '../../components/Shell';
import { overview, townPlanning, infrastructure, villages, sanctionedCount, CHECKED } from '../../data/dholera';
import { byLocation } from '../../data/projects';
import ProjectCard from '../../components/ProjectCard';
import { waLink } from '../../components/Sections';

export const metadata = {
  title: 'Dholera SIR – Smart City, Town Planning TP1–TP6, Villages & Infrastructure | Mukul Infra',
  description: 'Understand Dholera Special Investment Region: town planning schemes TP1 to TP6, villages, airport, expressway, DMIC and semiconductor plans — with status and sources clearly marked.',
  alternates: { canonical: '/dholera' },
  openGraph: { title: 'Dholera SIR guide | Mukul Infra & Developers', description: 'Town planning, villages and infrastructure status for Dholera Smart City.', url: '/dholera' },
};

export default function Dholera() {
  const list = byLocation('dholera-sir');
  return (
    <Shell>
      <PageHero bg="/img/land.jpg" eyebrow="Dholera SIR" title="Dholera Smart City — what is real, what is planned" crumbs={[['Home', '/'], ['Dholera SIR', '/dholera']]}
        lead="A fact-checked guide. Every item shows whether it is operational, under construction, announced or only proposed — with the source and the date we checked.">
        <div className="cta" style={{ marginTop: 24 }}>
          <a className="btn btn-wa" href={waLink('Hello Mukul, I want guidance on Dholera SIR.')} target="_blank" rel="noopener noreferrer">Ask about Dholera</a>
          <Link className="btn btn-ghost" href="/dholera/town-planning">Town Planning TP1–TP6</Link>
        </div>
      </PageHero>
      <section><div className="container">
        <div className="facts">
          <div><b>{overview.area}</b><span>Region area</span></div>
          <div><b>{sanctionedCount}</b><span>Preliminary TP schemes sanctioned (TP1–TP6)</span></div>
          <div><b>{villages.verifiedList.length}</b><span>Villages named in official plan</span></div>
          <div><b>{infrastructure.length}</b><span>Infrastructure items tracked</span></div>
        </div>
        <p className="note-box" style={{ marginTop: 24 }}>Location: {overview.district}. {overview.distance}. Authority: {overview.authority}. Source: <a href={overview.source} target="_blank" rel="noopener noreferrer">secondary source</a>; official portal: dholera.gujarat.gov.in. Checked {CHECKED}.</p>
        <div className="grid-3" style={{ marginTop: 40 }}>
          <Link href="/dholera/town-planning" className="card"><h3>Town Planning Schemes</h3><p>TP1–TP6 pages with gazette-backed sanction status, villages and sub-schemes.</p><span className="more">Explore →</span></Link>
          <Link href="/dholera/villages" className="card"><h3>Villages</h3><p>All 22 villages, with the sanctioned town planning schemes that name them.</p><span className="more">View →</span></Link>
          <Link href="/dholera/infrastructure" className="card"><h3>Infrastructure & updates</h3><p>Airport, expressway, DMIC, solar, semiconductor and more — with status labels and dates.</p><span className="more">View →</span></Link>
        </div>
      </div></section>
      <section className="services"><div className="container">
        <h2 className="title">Dholera property projects</h2>
        {list.length ? <div className="grid-3">{list.map((p) => <ProjectCard key={p.slug} pr={p} />)}</div> :
          <div className="empty"><h3>Client-owned Dholera listings</h3><p>No Dholera project data has been loaded into the website yet. Share your project details (developer, RERA number, plot sizes, pricing) and they will be added with verified sources — or ask Mukul for currently available options.</p>
            <a className="btn btn-gold" href="/#contact">Request Dholera options</a></div>}
      </div></section>
    </Shell>
  );
}
