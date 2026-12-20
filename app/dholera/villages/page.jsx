import Shell, { PageHero } from '../../../components/Shell';
import { villages } from '../../../data/dholera';

export const metadata = { title: 'Dholera SIR Villages – 22 Villages & Town Planning Schemes | Mukul Infra & Developers', description: 'The 22 villages of Dholera SIR with the sanctioned Town Planning Scheme (TP1–TP6) preliminary schemes that name them, from official gazette notifications.', alternates: { canonical: '/dholera/villages' } };

export default function Villages() {
  const list = villages.verifiedList;
  return (
    <Shell>
      <PageHero bg="/img/land.jpg" eyebrow="Dholera SIR" title="The 22 villages of Dholera SIR" crumbs={[['Home', '/'], ['Dholera SIR', '/dholera'], ['Villages', '/dholera/villages']]} lead="Village names with the sanctioned preliminary Town Planning Schemes that officially name them." />
      <section><div className="container">
        <div className="note-box">{villages.note}</div>
        <div className="grid-3" style={{ marginTop: 24 }}>
          {list.map((v) => (
            <div className="card" key={v.name}><h3>{v.name}</h3>
              {v.alt && <small style={{ color: 'var(--muted)' }}>{v.alt}</small>}
              <p>{v.tps.length ? <>Named in sanctioned preliminary TPS: <b>{v.tps.join(', ')}</b></> : 'Scheme: Contact for Details'}</p></div>))}
        </div>
        <ul className="srcs" style={{ marginTop: 24 }}>{villages.sources.map((s) => <li key={s}>{s.startsWith('http') ? <a href={s} target="_blank" rel="noopener noreferrer">{s}</a> : s}</li>)}</ul>
      </div></section>
    </Shell>
  );
}
