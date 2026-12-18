export function GET() {
  const siteUrl = import.meta.env.SITE;
  const deployed = siteUrl.startsWith('https://');
  const lines = deployed
    ? ['User-agent: *', 'Allow: /', `Sitemap: ${new URL('/sitemap.xml', siteUrl).toString()}`]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
