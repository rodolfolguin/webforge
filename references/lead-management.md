# Formularios, correo y gestión de leads

El agente debe construir formularios administrables, con campos editables, validación de servidor, antispam, aviso de privacidad y consentimiento aplicable. Guardar cada envío en BD antes de notificar por correo mediante proveedor autorizado (SMTP, SES, Resend u otro); registrar éxito/error/reintentos y no fingir envíos. Respuesta automática al visitante configurable. Correo destino editable por admin; verificar dominio SPF/DKIM/DMARC.

Crear rol LEAD_MANAGER: acceso a CRM asignado, nunca configuración general. Pipeline Nuevo > Contactado > Seguimiento > Convertido/Perdido/Archivado, etiquetas, responsable, tareas, notas, histórico, origen (formulario/QR/WhatsApp), filtros y exportación auditada. Autorización real en servidor, segregación por sucursal cuando aplique, control de PII y deduplicación conservadora.

Implementar métricas reales: consultas por canal, evolución, tiempos de respuesta y conversiones con definiciones transparentes. Cualquier automatización comercial requiere autorización y preferencias de contacto.
