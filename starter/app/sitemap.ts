import type { MetadataRoute } from 'next';
import { base, pages } from '../seo';
export default function sitemap(): MetadataRoute.Sitemap {
  return base ? pages.map(page => ({ url: base + page.path })) : [];
}
