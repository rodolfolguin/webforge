# WebForge v1.1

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
