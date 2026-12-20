import { notFound } from 'next/navigation';
import Shell, { PageHero } from '../../../../components/Shell';
import { townPlanning, CHECKED, DOC_SOURCE } from '../../../../data/dholera';
import { show } from '../../../../data/projects';
import { waLink } from '../../../../components/Sections';

export const dynamicParams = false;
export const generateStaticParams = () => townPlanning.map((t) => ({ tp: t.slug }));
const find = (s) => townPlanning.find((t) => t.slug === s);

export async function generateMetadata({ params }) {
  const t = find((await params).tp); if (!t) return {};
  return { title: `Dholera ${t.name} | Mukul Infra & Developers`, description: `${t.name} in Dholera SIR — area, plots, villages, zones and status with verified/unverified fields clearly marked.`, alternates: { canonical: `/dholera/town-planning/${t.slug}` } };
}

export default async function TP({ params }) {
  const t = find((await params).tp); if (!t) notFound();
  const R = ([k, v]) => <div className="spec" key={k}><dt>{k}</dt><dd>{show(v)}</dd></div>;
  return (
    <Shell>
      <PageHero bg="/img/land.jpg" eyebrow="Dholera SIR · Town Planning" title={t.name} crumbs={[['Home', '/'], ['Dholera SIR', '/dholera'], ['Town Planning', '/dholera/town-planning'], [`TP${t.n}`, `/dholera/town-planning/${t.slug}`]]}
        lead={t.status} />
      <section><div className="container"><div className="pd-grid">
        <div>
          <h2 className="h2">Official sanction status</h2>
          <dl className="specs">{[['Draft scheme', t.draft], ['Split into sub-schemes', t.split], ['Villages named in the notifications', t.villages.join(', ')]].map(R)}</dl>
          <h3 className="h2" style={{ fontSize: '1.25rem' }}>Sanctioned preliminary schemes</h3>
          <div className="infra">{t.preliminary.map((p) => (
            <article key={p.code} className="infra-item"><span className="st st-operational">Preliminary TPS {p.code} sanctioned</span>
              <h3>TPS {p.code} — {p.villages.join(', ')}</h3><p>{p.sanction}.</p>
              <small>{p.gazette} · Notification {p.notification} · {p.date}. Sanction of a preliminary scheme is a planning step; it does not mean development is complete.</small></article>))}</div>
          <h2 className="h2">Scheme details</h2>
          <dl className="specs">{[['Total area', t.area], ['Plots', t.plots], ['Geographic location', t.location],
            ['Residential zones', t.zones.residential], ['Commercial zones', t.zones.commercial], ['Industrial zones', t.zones.industrial],
            ['Public infrastructure', t.infrastructure], ['Road network & connectivity', t.roads], ['Development phases', t.phases], ['Proposed infrastructure', t.proposed], ['Key highlights', t.highlights], ['Official maps', t.maps]].map(R)}</dl>
          <p className="note-box">Verification: {t.verified}. Proposed or approved developments are not shown as completed.</p>
          <h2 className="h2">Sources</h2>
          <ul className="srcs">{t.sources.map((s) => <li key={s}><a href={s} target="_blank" rel="noopener noreferrer">{s}</a></li>)}<li>{DOC_SOURCE}</li><li>Checked: {CHECKED}</li></ul>
        </div>
        <aside className="pd-side"><div className="side-card"><b className="price">Need the official TP map?</b><small>We can help you obtain and read the sanctioned scheme documents.</small>
          <a className="btn btn-wa" href={waLink(`Hello Mukul, I need details of Dholera TP${t.n}.`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div></aside>
      </div></div></section>
    </Shell>
  );
}
