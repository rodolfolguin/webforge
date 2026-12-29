---
name: webforge
description: Skill universal para webs administrables, CRM/leads, formularios/correo, WhatsApp, encuestas y dashboards con diseño posterior.
---

# WebForge v1.2

## Cuándo utilizarla
Cuando el usuario solicite crear, instalar, desarrollar o desplegar una web con WebForge.

## Proceso obligatorio
1. Leer references/questionnaire.md. Hacer cuestionario en grupos pequeños y no repetir preguntas contestadas.
2. Registrar decisiones no secretas en project.config.json y validarlas con scripts/validate-config.py.
3. Mostrar plan, servicios, costos potenciales y accesos. Solicitar consentimiento antes de crear repositorios, proyectos cloud, cambiar DNS, generar costos o publicar en producción.
4. Leer las referencias de arquitectura, seguridad, bases de datos y módulos, incluidas references/lead-management.md, references/whatsapp-restaurant.md, references/satisfaction-analytics.md, references/responsive.md y references/optional-growth.md según módulos elegidos.
5. Comprobar herramientas realmente conectadas. Si faltan permisos, detener solo el paso afectado y no inventar éxitos.
6. Generar esqueleto mediante scripts/scaffold.py y starter/. El starter NO es un CMS terminado. Implementar las funcionalidades solicitadas y verificarlas.
7. Preparar CI/CD, preview y despliegue según references/deployment.md. Nunca aplicar migraciones destructivas automáticamente.
8. Implementar formularios reales con correo, rol gestor de leads, WhatsApp, visitas, encuestas y dashboard si están activos. Verificar consentimiento, proveedor autorizado y distinción entre clic QR y asistencia real. Comprobar responsividad en móviles, tablets y escritorio.
9. Aplicar references/seo-ai.md a cada ruta pública. Completar el registro de páginas de starter/seo.ts, validar los contenidos SEO/GEO en HTML servido y comprobar references/acceptance.md con evidencias.
10. Tras verificar la plataforma base, DETENERSE y solicitar prompt de diseño. Seguir references/design-workflow.md.
11. Publicar la versión final únicamente tras aprobación y pruebas. Documentar avances en docs/STATUS.md.

## Reglas
- GitHub almacena código, no ejecuta el backend Next.js ni es la base de datos.
- No almacenar secretos ni contraseñas en repositorios o archivos de configuración.
- Las actualizaciones CMS se guardan en la base de datos, sin commits.
- Verificar permisos admin/editor en el servidor.
- Supabase/PostgreSQL es preferido; MySQL requiere adaptación y pruebas de esquema.
- No declarar producción terminada sin pruebas.

## Restricciones de contacto
- Click-to-chat no entrega el teléfono del visitante ni confirma mensajes.
- Compartir carta no acredita asistencia: exigir registro voluntario o check-in real.
- Envíos proactivos a WhatsApp requieren integración autorizada, consentimiento y políticas vigentes.
- Datos personales y preferencias por finalidad bajo control RBAC; métricas reales y no inventadas.
