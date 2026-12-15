import { published } from '../data/projects';
import { townPlanning } from '../data/dholera';
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://mukulinfra.com';
export default function sitemap() {
  const now = new Date();
  const fixed = ['', '/projects', '/dholera', '/dholera/town-planning', '/dholera/villages', '/dholera/infrastructure'];
  return [
    ...fixed.map((p) => ({ url: SITE + p, lastModified: now })),
    ...townPlanning.map((t) => ({ url: `${SITE}/dholera/town-planning/${t.slug}`, lastModified: now })),
    ...published().map((p) => ({ url: `${SITE}/projects/${p.slug}`, lastModified: new Date(p.lastVerified) })),
  ];
}
