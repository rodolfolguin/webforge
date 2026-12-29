import type { MetadataRoute } from 'next';
import { base } from '../seo';
export default function robots(): MetadataRoute.Robots {
  if (!base) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/preview/'] },
    sitemap: base+'/sitemap.xml' };
}
