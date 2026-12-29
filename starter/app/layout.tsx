import type { Metadata } from 'next';
import { site, base } from '../seo';
import './styles.css';
export const metadata: Metadata = {
  title: site.name, robots: { index: !!base, follow: !!base }
};
export default function Layout({children}:Readonly<{children:React.ReactNode}>){
  return <html lang={site.locale}><body>{children}</body></html>
}
