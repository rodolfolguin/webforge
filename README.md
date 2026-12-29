# WebForge v1.2

Skill universal de creación guiada de sitios web administrables, con GitHub, Supabase o PostgreSQL, hosting y personalización final mediante prompt visual.

Contiene instrucciones SKILL.md, referencias técnicas, scripts, schemas y un starter Next.js/Prisma.

**Estado: starter técnico, no CMS listo para producción.** El agente implementa y verifica las funcionalidades reales antes de publicar.

## Uso
Instalar o clonar este repositorio en la carpeta de Skills de un agente compatible, o indicarle que lea SKILL.md.
Iniciar: "Usa WebForge para crear una web. Comienza por el cuestionario y solicita mi prompt visual al finalizar la plataforma base."

## Prueba
python3 scripts/validate-config.py examples/restaurant.config.json
python3 scripts/scaffold.py --config examples/restaurant.config.json --output /tmp/webforge-demo

Nunca guardar credenciales reales en Git. GitHub Pages no ejecuta aplicaciones Next.js con backend.

## Capacidades v1.1
Formularios con aviso por email, gestión de leads con rol exclusivo, WhatsApp, compartir carta, registro voluntario de clientes/visitas, encuestas CSAT/NPS, dashboard y responsive en todos los dispositivos. También se ofrecen reservas, fidelización, multisucursal y automatizaciones opt-in. Detalle en references/lead-management.md, references/whatsapp-restaurant.md, references/satisfaction-analytics.md, references/responsive.md y references/optional-growth.md.

**Nota:** las especificaciones de módulos no equivalen a una implementación operativa; el agente debe construirlas y probarlas.

## SEO y GEO en la versión 1.2

Cada sitio generado incluye metadatos, idioma, URL canónica, Open Graph, tarjetas sociales, datos estructurados JSON-LD, robots.txt, sitemap.xml y un resumen público llms.txt. El generador toma el nombre y el idioma de la configuración. No copia secretos al registro de páginas.

Por defecto, los entornos de prueba solicitan que los buscadores no los indexen. Para publicar, configura en el entorno de producción NEXT_PUBLIC_SITE_URL con el origen HTTPS, SITE_DESCRIPTION con una descripción pública aprobada y SEARCH_INDEXABLE=true. Vuelve a compilar. Consulta [la guía de SEO y GEO](references/seo-ai.md) para añadir rutas, comprobar las salidas y adaptar el contenido.
