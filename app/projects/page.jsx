import Shell, { PageHero, JsonLd, SITE } from '../../components/Shell';
import ProjectsExplorer from '../../components/ProjectsExplorer';
import { published, LOCATIONS, DEVELOPERS } from '../../data/projects';

export const metadata = {
  title: 'Real Estate Projects – Dholera, Dubai, Pune, Goa | Mukul Infra & Developers',
  description: 'Browse verified real estate projects: Danube Properties in Dubai, Shapoorji Pallonji in Pune and the Mumbai–Pune corridor, plus Dholera SIR guidance. Every listing links to its official source.',
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Real Estate Projects | Mukul Infra & Developers', description: 'Verified projects across Dholera SIR, Dubai, Pune and the Mumbai–Pune corridor.', url: '/projects' },
};

export default function Projects() {
  const items = published();
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/projects/${p.slug}`, name: p.name })) };
  return (
    <Shell>
      <PageHero bg="/img/towers.jpg" eyebrow="Projects" title="Real estate projects across India & Dubai" crumbs={[['Home', '/'], ['Projects', '/projects']]}
        lead="Projects are listed only after checking the developer’s official source. Prices are the developer’s starting prices on the date shown; always confirm RERA details before you buy." />
      <section><div className="container"><ProjectsExplorer items={items} locations={LOCATIONS} developers={DEVELOPERS} /></div></section>
      <JsonLd data={ld} />
    </Shell>
  );
}
