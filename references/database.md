# Datos

PostgreSQL en Supabase o PostgreSQL externo. DATABASE_URL solo en secretos. Prisma y migraciones versionadas revisadas antes de producción.

Modelos esperados: User, Role, SiteSettings, Page, Section, Navigation, Media, Post, Promotion, ContactSubmission, AuditEvent y modelos opcionales de restaurantes.

Separar storage externo, hacer backups y pruebas de restauración. Cambiar a MySQL/MariaDB requiere adaptar y probar ORM/esquema/migraciones.

## Modelos comerciales opcionales
Lead, LeadActivity, Assignment, FormDefinition, FormSubmission, MailDelivery, ContactConsent, ConsentEvent, Branch, MenuShareEvent, GuestVisit, SurveyTemplate, SurveyInvitation, SurveyResponse, MessageDelivery y AnalyticsEvent. Distinguir asistencia autodeclarada de confirmada y métricas de QR vs visitas. ContactConsent con finalidad, canal, versión y revocación. Índices por fecha, sucursal, estado, responsable e idempotencia. Evitar PII en URLs y exportaciones no autorizadas.
