# SEO y visibilidad en IA

SSR y HTML semántico, sitemap dinámico, robots, canonical, metadatos y Open Graph por página, URLs limpias, redirecciones, imágenes optimizadas, JSON-LD Schema.org según negocio, datos locales reales, fechas/autoría y preguntas frecuentes.

Integrar Search Console y Bing Webmaster Tools cuando estén autorizados. Respetar políticas para rastreadores. llms.txt opcional; no garantiza inclusión en asistentes de IA. Evitar bloquear contenido público indexable y nunca exponer recursos privados.

## Publicación y verificación
1. Recoge el nombre, el idioma y una descripción verificable. Define en producción NEXT_PUBLIC_SITE_URL con el origen HTTPS sin subrutas, SITE_DESCRIPTION y SEARCH_INDEXABLE=true. En vistas previas deja el último valor en false. Vercel y Netlify también se comprueban por entorno. En otros hosts separa las variables por entorno. Vuelve a compilar al cambiar valores.
2. En seo.ts registra cada ruta pública con path desde la raíz, title y summary únicos. En cada página usa pageMetadata con su entrada. Para el CMS, deriva estas entradas de los registros publicados y usa la misma selección para el sitemap y el resumen llms.txt. No incluyas vistas previas, formularios enviados, usuarios ni rutas con identificadores privados.
3. Redacta la respuesta principal en HTML visible. Incluye qué ofrece el negocio, para quién, dónde y cómo contactar. Usa encabezados descriptivos y ejemplos verificables. Cita fuentes cuando corresponda. No inventes reseñas, sedes ni cifras. El JSON-LD debe reflejar contenido visible. Configura imágenes públicas para compartir y textos alternativos.
4. Tras compilar, verifica el HTML de cada URL canónica, /robots.txt, /sitemap.xml y /llms.txt. Comprueba que las páginas públicas devuelvan 200. Si el sitio vive en una subruta, adapta las URL a la ruta de montaje y configura robots.txt en la raíz del host. No sustituyas reglas de otros sitios.
5. El rastreo no sustituye a la autenticación. Protege los datos internos mediante permisos. El resumen llms.txt es opcional para consumidores compatibles y no garantiza menciones o posicionamiento.
