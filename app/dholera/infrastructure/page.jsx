import Shell, { PageHero } from '../../../components/Shell';
import { infrastructure } from '../../../data/dholera';

export const metadata = { title: 'Dholera Infrastructure Updates – Airport, Expressway, DMIC, Semiconductor | Mukul Infra', description: 'Status-labelled updates on Dholera airport, Ahmedabad–Dholera Expressway, DMIC, solar park and semiconductor plans, with sources and dates.', alternates: { canonical: '/dholera/infrastructure' } };

export default function Infra() {
  return (
    <Shell>
      <PageHero bg="/img/land.jpg" eyebrow="Dholera SIR" title="Infrastructure & development updates" crumbs={[['Home', '/'], ['Dholera SIR', '/dholera'], ['Infrastructure', '/dholera/infrastructure']]} lead="Operational, under construction, announced and proposed items are kept separate. Always confirm the latest status with the official agency." />
      <section><div className="container"><div className="infra">
        {infrastructure.map((i) => (
          <article key={i.name} className="infra-item">
            <span className={`st st-${i.status}`}>{i.statusLabel}</span>
            <h3>{i.name}</h3><p>{i.detail}</p>
            <small>{i.note} · Source: <a href={i.source} target="_blank" rel="noopener noreferrer">link</a> · Checked {i.date}</small>
          </article>))}
      </div></div></section>
    </Shell>
  );
}
