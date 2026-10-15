# Arquitectura

Next.js App Router + TypeScript + PostgreSQL + Prisma. Hosting Vercel o VPS Docker. Almacenamiento persistente externo como S3 o Supabase Storage.

Separar frontend público, CMS, autenticación/autorización, servicios, base de datos y conectores externos. Gestionar páginas, secciones ordenables/visibles, menús, posts, promociones, multimedia, permisos, auditoría y configuraciones.

Secciones definidas mediante componentes permitidos y datos validados, jamás ejecutar JS arbitrario de editores. SSR/ISR con invalidación de caché. Datos separados del sistema de diseño. Instalaciones independientes inicialmente, preparadas para evolucionar.
