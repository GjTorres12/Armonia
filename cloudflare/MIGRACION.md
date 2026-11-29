# Migración Cloudflare — candidato no publicado

Cuenta personal de Nexora. GitHub Pages sigue sirviendo la última versión estable desde main.
La infraestructura de Armonía es independiente: Worker armonia-api y D1 armonia-db.
La migración 0001 está aplicada en D1; no se importaron datos de Firebase ni se modificó SIAC.

## Decisiones
- Mantener GitHub Pages como frontend durante la validación, conservar el almacenamiento local y el modo claro.
- Usuario y contraseña, sin verificación de correo. Los grupos privados requieren invitación y aprobación.
- Las contraseñas usan PBKDF2 SHA-256, sal individual y un secreto AUTH_PEPPER que debe provisionarse fuera de GitHub. Evaluar KDF, cuotas CPU y seguridad antes de habilitar accesos.
- Sesiones opacas con hashes en D1 y caducidad; token en sessionStorage para el candidato de GitHub Pages.
- Sincronización inicial mediante consultas acotadas (1,5 s para el cuaderno en vivo, 7 s para cantos/cultos); no es WebSocket. Medir cuotas compartidas, latencia y comportamiento offline; evaluar Durable Objects para el cierre.
- OCR impreso permanece local; reconocimiento manuscrito no se conecta a Firebase en el candidato.
- Recuperación de contraseña sin correo todavía pendiente (códigos de recuperación o flujo administrativo seguro). No presentar como funcional.
- No se cambia main ni se publica el candidato como producción hasta pasar pruebas, incluir recuperación, asegurar cachés por usuario, validar permisos de revocación y ensayar sincronización real.

## Pendientes
1. Ejecutar pruebas de API y aplicación; validar límites de D1 y CPU.
2. Implementar recuperación sin correo, revisar gestión/expiración de sesiones, auditoría y limpieza periódica.
3. Configurar secret AUTH_PEPPER mediante Cloudflare, nunca incluirlo en el repositorio.
4. Desplegar candidato y probar tres cuentas/dispositivos, aislamiento, reconexión, respaldo y restauración.
5. Publicar frontend validado y verificar PWA. Si se traslada a Cloudflare estático, configurar rutas, CSP, cookies seguras y service worker; no perder biblioteca local del origen anterior.
6. Mantener Firebase intacto hasta confirmar que no hay datos que preservar y que el reemplazo funciona.

No se contratarán planes de pago ni se mezclarán recursos con SIAC.