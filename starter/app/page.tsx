import { base, site, pages, pageMetadata, websiteJson } from '../seo';
export const metadata = pageMetadata(pages[0]);
export default function Home(){
  return <main>
    <h1>{site.name}</h1>
    <p>{site.description || 'Sitio en preparación'}</p>
    {base && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:websiteJson()}}/>}
  </main>
}
