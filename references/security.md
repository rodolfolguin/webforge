# Seguridad

Auth mantenida, sesiones seguras, autorización en servidor, roles admin/editor, validación de entrada, protección CSRF según arquitectura, rate limits, cargas de archivos restringidas, registros de auditoría, privilegios mínimos.

Nunca subir secretos, tokens, service role keys, respaldos o .env a Git. Mantener HTTPS, entornos separados, backup/restauración comprobada, logs sin datos sensibles y pruebas negativas de acceso.

## CRM, visitantes y comunicaciones
Role LEAD_MANAGER con solo leads asignados y encuestas autorizadas; opcional ANALYST de métricas agregadas sin PII. Auditar acceso/exportación y segmentar por sucursal. Consentimiento por finalidad y canal, texto/version, timestamp y baja; no inferir consentimiento comercial desde escaneo QR o visita. Nunca revelar números en URLs, analíticas o logs. WhatsApp proactivo solo mediante API aprobada y reglas vigentes; no automatizar WhatsApp Web.
