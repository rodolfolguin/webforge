import { base, site, pages } from '../../seo';
export const dynamic = 'force-static';
export function GET() {
  if (!base) return new Response('Sitio en preparación', { headers: {'X-Robots-Tag':'noindex'} });
  const links = pages.map(p => '- ['+p.title+']('+base+p.path+'): '+p.summary);
  return new Response(['# '+site.name, '', '> '+site.description, '', '## Páginas', ...links, ''].join('\n'),
    {headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
