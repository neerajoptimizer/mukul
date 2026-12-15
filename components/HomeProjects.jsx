import Link from 'next/link';
import ProjectCard from './ProjectCard';
import { LOCATIONS, published, byLocation } from '../data/projects';

export default function HomeProjects() {
  const featured = published().filter((p) => p.featured).slice(0, 3);
  return (
    <section className="services" id="projects">
      <div className="container center">
        <span className="eyebrow rv">Projects by Location</span>
        <h2 className="title rv">Explore <em>verified</em> projects</h2>
        <p className="lead rv">Browse by destination. Each project links to the developer’s official source.</p>
        <div className="chipbar rv" style={{ justifyContent: 'center', marginTop: 28 }}>
          {LOCATIONS.map((l) => <Link key={l.slug} href={l.slug === 'dholera-sir' ? '/dholera' : `/projects?loc=${l.slug}`}><button type="button">{l.name} ({byLocation(l.slug).length})</button></Link>)}
        </div>
        <div className="grid-3" style={{ textAlign: 'left' }}>{featured.map((p) => <ProjectCard key={p.slug} pr={p} />)}</div>
        <div style={{ marginTop: 36 }}><Link href="/projects" className="btn btn-gold">View all projects →</Link></div>
      </div>
    </section>
  );
}
