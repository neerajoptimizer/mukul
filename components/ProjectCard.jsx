import Link from 'next/link';
import { formatPrice, DEVELOPERS, LOCATIONS } from '../data/projects';

const REP = { dubai: '/img/dubai.jpg', pune: '/img/apartment.jpg', 'mumbai-pune-corridor': '/img/villa.jpg', goa: '/img/villa.jpg', 'dholera-sir': '/img/land.jpg' };

export function ProjectImage({ pr, large }) {
  if (pr.image) return <img src={pr.image} alt={pr.imageAlt || `${pr.name} – ${pr.locality}`} loading="lazy" />;
  const loc = LOCATIONS.find((l) => l.slug === pr.locationSlug)?.name;
  return (
    <div className={'ph' + (large ? ' big' : '')} role="img" aria-label={`${pr.name} — representative image, not the actual project`}
      style={REP[pr.locationSlug] ? { backgroundImage: `linear-gradient(0deg,rgba(5,15,34,.85),rgba(5,15,34,.15) 65%),url(${REP[pr.locationSlug]})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
      <b>{pr.name}</b><span>{pr.locality}{loc ? ` · ${loc}` : ''}</span><i>Representative image · official images on developer website</i>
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
