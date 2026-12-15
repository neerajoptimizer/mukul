import { notFound } from 'next/navigation';
import Shell, { PageHero } from '../../../../components/Shell';
import { townPlanning, CHECKED } from '../../../../data/dholera';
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
      <PageHero eyebrow="Dholera SIR · Town Planning" title={t.name} crumbs={[['Home', '/'], ['Dholera SIR', '/dholera'], ['Town Planning', '/dholera/town-planning'], [`TP${t.n}`, `/dholera/town-planning/${t.slug}`]]}
        lead={t.status || 'Detailed verified information for this scheme has not been loaded yet.'} />
      <section><div className="container"><div className="pd-grid">
        <div>
          <dl className="specs">{[['Total area', t.area], ['Plots', t.plots], ['Villages covered', t.villages], ['Geographic location', t.location],
            ['Residential zones', t.zones.residential], ['Commercial zones', t.zones.commercial], ['Industrial zones', t.zones.industrial],
            ['Public infrastructure', t.infrastructure], ['Road network & connectivity', t.roads], ['Development phases', t.phases], ['Proposed infrastructure', t.proposed], ['Key highlights', t.highlights], ['Official maps', t.maps]].map(R)}</dl>
          <p className="note-box">Verification: {t.verified}. Proposed or approved developments are not shown as completed.</p>
          <h2 className="h2">Sources</h2>
          <ul className="srcs">{t.sources.map((s) => <li key={s}><a href={s} target="_blank" rel="noopener noreferrer">{s}</a></li>)}<li>Checked: {CHECKED}</li></ul>
        </div>
        <aside className="pd-side"><div className="side-card"><b className="price">Need the official TP map?</b><small>We can help you obtain and read the sanctioned scheme documents.</small>
          <a className="btn btn-wa" href={waLink(`Hello Mukul, I need details of Dholera TP${t.n}.`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div></aside>
      </div></div></section>
    </Shell>
  );
}
