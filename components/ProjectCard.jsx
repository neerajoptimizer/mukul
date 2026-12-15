import Link from 'next/link';
import { formatPrice, DEVELOPERS, LOCATIONS } from '../data/projects';

export function ProjectImage({ pr, large }) {
  if (pr.image) return <img src={pr.image} alt={pr.imageAlt || `${pr.name} – ${pr.locality}`} loading="lazy" />;
  const loc = LOCATIONS.find((l) => l.slug === pr.locationSlug)?.name;
  return (
    <div className={'ph' + (large ? ' big' : '')} role="img" aria-label={`${pr.name} — official images on the developer website`}>
      <b>{pr.name}</b><span>{pr.locality}{loc ? ` · ${loc}` : ''}</span><i>Official images: developer website</i>
    </div>
  );
}

export default function ProjectCard({ pr }) {
  const dev = DEVELOPERS[pr.developerSlug];
  return (
    <article className="card pcard">
      <Link href={`/projects/${pr.slug}`} className="cimg"><ProjectImage pr={pr} /></Link>
      <div className="cbody">
        <small className="tagline">{dev?.name} · {pr.locality}</small>
        <h3><Link href={`/projects/${pr.slug}`}>{pr.name}</Link></h3>
        <p>{pr.short}</p>
        <div className="pmeta"><b>{formatPrice(pr)}</b>{pr.status && <span>{pr.status}</span>}</div>
        <Link className="more" href={`/projects/${pr.slug}`}>View details →</Link>
      </div>
    </article>
  );
}
