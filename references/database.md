# Datos

PostgreSQL en Supabase o PostgreSQL externo. DATABASE_URL solo en secretos. Prisma y migraciones versionadas revisadas antes de producción.

Modelos esperados: User, Role, SiteSettings, Page, Section, Navigation, Media, Post, Promotion, ContactSubmission, AuditEvent y modelos opcionales de restaurantes.

Separar storage externo, hacer backups y pruebas de restauración. Cambiar a MySQL/MariaDB requiere adaptar y probar ORM/esquema/migraciones.
