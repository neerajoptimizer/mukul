'use client';
import { useMemo, useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';

export default function ProjectsExplorer({ items, locations, developers }) {
  const [loc, setLoc] = useState('all');
  const [dev, setDev] = useState('all');
  const [q, setQ] = useState('');
  useEffect(() => { const l = new URLSearchParams(location.search).get('loc'); if (l) setLoc(l); }, []);
  const list = useMemo(() => items.filter((p) =>
    (loc === 'all' || p.locationSlug === loc) && (dev === 'all' || p.developerSlug === dev) &&
    (!q || (p.name + ' ' + p.locality + ' ' + p.city).toLowerCase().includes(q.toLowerCase()))), [items, loc, dev, q]);
  return (
    <>
      <div className="filters">
        <div className="chipbar" role="tablist" aria-label="Location">
          <button className={loc === 'all' ? 'on' : ''} onClick={() => setLoc('all')}>All</button>
          {locations.map((l) => <button key={l.slug} className={loc === l.slug ? 'on' : ''} onClick={() => setLoc(l.slug)}>{l.name}</button>)}
        </div>
        <div className="frow">
          <input type="search" placeholder="Search project or locality…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search projects" />
          <select value={dev} onChange={(e) => setDev(e.target.value)} aria-label="Developer">
            <option value="all">All developers</option>
            {Object.entries(developers).map(([k, d]) => <option key={k} value={k}>{d.name}</option>)}
          </select>
        </div>
      </div>
      <p className="count">{list.length} project{list.length === 1 ? '' : 's'}</p>
      {list.length ? <div className="grid-3">{list.map((p) => <ProjectCard key={p.slug} pr={p} />)}</div> : (
        <div className="empty"><h3>No verified projects here yet</h3><p>We add a project only after checking the developer’s official source. Tell us what you are looking for and we will share verified options.</p>
          <a className="btn btn-gold" href="/#contact">Enquire now</a></div>
      )}
    </>
  );
}
