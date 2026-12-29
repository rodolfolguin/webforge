# Validación

- [ ] Cuestionario y config validados
- [ ] Repositorio y permisos verificados
- [ ] Supabase/PostgreSQL conectado
- [ ] Autenticación admin/editor y casos negativos probados
- [ ] CMS páginas, secciones, borradores y navegación CRUD real
- [ ] Noticias, promociones y módulos elegidos operativos
- [ ] Archivos externos persistentes
- [ ] Formularios probados
- [ ] SEO, sitemap y datos estructurados
- [ ] Build, lint, typecheck y tests
- [ ] Preview, DNS/HTTPS según el caso
- [ ] Backup/restore documentados
- [ ] Prompt de diseño solicitado después de validar base
- [ ] Diseño aprobado, regresión y publicación verificada

Registrar pruebas, evidencia y pendientes en docs/STATUS.md. No afirmar terminación sin evidencia.

## Verificaciones v1.1
- [ ] Formulario guarda envío y entrega aviso por proveedor de correo, con reintentos de error y antispam
- [ ] Rol LEAD_MANAGER probado con accesos permitidos y denegados
- [ ] WhatsApp abre número correcto; compartir carta no registra destinatarios ficticios
- [ ] Registro voluntario guarda nombre/teléfono/fecha y distingue visita declarada o confirmada
- [ ] Encuestas se envían solamente por canales consentidos, con opt-out y respuestas verificables
- [ ] Dashboard distingue QR, visitas, invitaciones, respuestas y leads con métricas reales
- [ ] Sitio/panel responsivos probados móvil/tablet/escritorio y accesibles con teclado
- [ ] Integraciones de terceros y costes aprobados; exportaciones PII protegidas
- [ ] Preview con noindex y sin entradas públicas. Producción con canonical HTTPS, idioma y datos JSON-LD coherentes con el contenido.
- [ ] Verificar robots.txt, sitemap.xml y llms.txt con el dominio real y sin información privada.
