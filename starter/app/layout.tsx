import type { Metadata } from 'next';
import './styles.css';
export const metadata: Metadata = {title:'WebForge Starter',description:'Sitio pendiente de desarrollo'};
export default function Layout({children}:Readonly<{children:React.ReactNode}>){return <html lang="es"><body>{children}</body></html>}
