import type { Metadata } from 'next';
import identity from './identity.json';

// Solo contenido público aprobado. El entorno de pruebas permanece fuera del índice.
const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const requested = process.env.SEARCH_INDEXABLE === 'true'
  && process.env.NODE_ENV === 'production'
  && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production')
  && (!process.env.CONTEXT || process.env.CONTEXT === 'production');
const description = process.env.SITE_DESCRIPTION?.trim() || '';
function publicOrigin() {
  if (!requested) return null;
  if (!origin || !description) throw new Error('Faltan NEXT_PUBLIC_SITE_URL o SITE_DESCRIPTION');
  const url = new URL(origin);
  if (url.protocol !== 'https:' || url.username || url.password || url.port || url.search || url.hash
    || url.pathname !== '/' || !url.hostname.includes('.') || /(^|\.)(localhost|local|example|invalid|test)$/.test(url.hostname)
    || /^\d+\.\d+\.\d+\.\d+$/.test(url.hostname)) throw new Error('Usa el origen HTTPS público sin ruta ni credenciales');
  return url.origin;
}
export const base = publicOrigin();
export const site = { ...identity, description };
export const pages = [{ path: '/', title: site.name, summary: description }];

export function pageMetadata(page: typeof pages[number]): Metadata {
  const title = page.title;
  if (!base) return { title, robots: { index: false, follow: false } };
  const url = base + page.path;
  return {
    title, description: page.summary, alternates: { canonical: url },
    openGraph: { type: 'website', title, description: page.summary, siteName: site.name,
      url, locale: site.locale.replace('-', '_') },
    twitter: { card: 'summary', title, description: page.summary }
  };
}

export function websiteJson() {
  return JSON.stringify({ '@context':'https://schema.org', '@type':'WebSite',
    name:site.name, url:base+'/', description, inLanguage:site.locale
  }).replace(/</g, '\\u003c');
}
