import Link from 'next/link';
import Shell, { PageHero } from '../../../components/Shell';
import { townPlanning } from '../../../data/dholera';
import { show } from '../../../data/projects';

export const metadata = {
  title: 'Dholera Town Planning Schemes TP1 to TP6 | Mukul Infra & Developers',
  description: 'Dholera SIR Town Planning Schemes TP1–TP6: area, plots, villages, zones and development status. Unverified fields are clearly marked.',
  alternates: { canonical: '/dholera/town-planning' },
};

export default function TPList() {
  return (
    <Shell>
      <PageHero eyebrow="Dholera SIR" title="Town Planning Schemes (TP1–TP6)" crumbs={[['Home', '/'], ['Dholera SIR', '/dholera'], ['Town Planning', '/dholera/town-planning']]}
        lead="Six schemes are proposed to implement the Dholera SIR Development Plan. We publish only what we could verify; the rest says “Contact for Details” until official documents are added." />
      <section><div className="container"><div className="grid-3">
        {townPlanning.map((t) => (
          <Link key={t.slug} href={`/dholera/town-planning/${t.slug}`} className="card">
            <h3>{t.name}</h3>
            <p><b>Area:</b> {show(t.area)}<br /><b>Plots:</b> {show(t.plots)}<br /><b>Villages:</b> {show(t.villages)}</p>
            <span className="more">Details →</span>
          </Link>))}
      </div></div></section>
    </Shell>
  );
}
