# Deploy y dominios

GitHub guarda código. PR: lint/typecheck/build/tests y preview. Publicar en main tras aprobación y controles.

Vercel: conectar repo, configurar secretos, preview/prod, verificación de dominio y rollback.
VPS: Docker, reverse proxy, HTTPS auto-renovable, despliegue vía runner seguro y health checks.
Supabase/hosting/DNS requieren herramientas conectadas y permisos autorizados.

DNS: mostrar registros A/AAAA/CNAME/TXT reales que proporciona el proveedor. No inventar IP. No alterar MX, SPF, DKIM o DMARC del correo corporativo. Verificar DNS y HTTPS.
Evitar migraciones destructivas automáticas. La BD y archivos sobreviven al despliegue.
