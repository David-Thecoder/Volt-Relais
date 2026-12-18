import { generators } from '../data/generators';

const paths = ['/', '/groupes/', '/services/', ...generators.map((item) => `/groupes/${item.id}/`)];

export function GET() {
  const siteUrl = import.meta.env.SITE;
  const urls = paths.map((path) => `  <url><loc>${new URL(path, siteUrl).toString()}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
