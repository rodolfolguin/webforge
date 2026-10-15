---
name: webforge
description: Skill universal para crear sitios web administrables, preparar GitHub/Supabase/hosting, validar el CMS y después solicitar un prompt de diseño.
---

# WebForge v1.0

## Cuándo utilizarla
Cuando el usuario solicite crear, instalar, desarrollar o desplegar una web con WebForge.

## Proceso obligatorio
1. Leer references/questionnaire.md. Hacer cuestionario en grupos pequeños y no repetir preguntas contestadas.
2. Registrar decisiones no secretas en project.config.json y validarlas con scripts/validate-config.py.
3. Mostrar plan, servicios, costos potenciales y accesos. Solicitar consentimiento antes de crear repositorios, proyectos cloud, cambiar DNS, generar costos o publicar en producción.
4. Leer las referencias de arquitectura, seguridad, bases de datos y módulos.
5. Comprobar herramientas realmente conectadas. Si faltan permisos, detener solo el paso afectado y no inventar éxitos.
6. Generar esqueleto mediante scripts/scaffold.py y starter/. El starter NO es un CMS terminado. Implementar las funcionalidades solicitadas y verificarlas.
7. Preparar CI/CD, preview y despliegue según references/deployment.md. Nunca aplicar migraciones destructivas automáticamente.
8. Validar SEO/IA y comprobar references/acceptance.md con evidencias.
9. Tras verificar la plataforma base, DETENERSE y solicitar prompt de diseño. Seguir references/design-workflow.md.
10. Publicar la versión final únicamente tras aprobación y pruebas. Documentar avances en docs/STATUS.md.

## Reglas
- GitHub almacena código, no ejecuta el backend Next.js ni es la base de datos.
- No almacenar secretos ni contraseñas en repositorios o archivos de configuración.
- Las actualizaciones CMS se guardan en la base de datos, sin commits.
- Verificar permisos admin/editor en el servidor.
- Supabase/PostgreSQL es preferido; MySQL requiere adaptación y pruebas de esquema.
- No declarar producción terminada sin pruebas.
