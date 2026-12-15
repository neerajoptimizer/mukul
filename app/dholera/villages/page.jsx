import Shell, { PageHero } from '../../../components/Shell';
import { villages } from '../../../data/dholera';

export const metadata = { title: 'Dholera SIR Villages – Verified List Status | Mukul Infra & Developers', description: 'Dholera SIR villages: status of the verified village list and why the commonly cited figure of 22 villages needs official confirmation.', alternates: { canonical: '/dholera/villages' } };

export default function Villages() {
  return (
    <Shell>
      <PageHero eyebrow="Dholera SIR" title="Dholera SIR villages" crumbs={[['Home', '/'], ['Dholera SIR', '/dholera'], ['Villages', '/dholera/villages']]} lead="We list a village only when it is supported by official records." />
      <section><div className="container">
        <div className="note-box"><b>Verification status:</b> {villages.verifiedList.length} of ~{villages.expectedCount} villages verified.<br />{villages.discrepancy}</div>
        {villages.verifiedList.length > 0 && <div className="grid-3">{villages.verifiedList.map((v) => <div className="card" key={v.name}><h3>{v.name}</h3></div>)}</div>}
        <div className="empty" style={{ marginTop: 30 }}><h3>Need the village-wise details?</h3><p>Ask us for the notified village list and the corresponding TP scheme records for any plot you are considering.</p><a className="btn btn-gold" href="/#contact">Request details</a></div>
        <ul className="srcs" style={{ marginTop: 24 }}>{villages.sources.map((s) => <li key={s}><a href={s} target="_blank" rel="noopener noreferrer">{s}</a></li>)}</ul>
      </div></section>
    </Shell>
  );
}
