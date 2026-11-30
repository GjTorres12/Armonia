# Informe de seguridad · Armonía

- Contraseñas: PBKDF2-HMAC-SHA-256, sal individual, 100,000 iteraciones y secreto `AUTH_PEPPER` guardado en Cloudflare.
- Sesiones: tokens aleatorios de 256 bits; D1 guarda su hash; navegador usa `sessionStorage`; logout revoca el token.
- Recuperación: código aleatorio de 256 bits, almacenado como hash y de un solo uso. Restablecer incrementa la versión de contraseña y elimina sesiones anteriores.
- Protección: límite de intentos por IP/usuario, origen permitido, respuestas sin caché, consultas parametrizadas y tamaño de JSON restringido.
- Autorización: el Worker valida membresía y función por grupo; administración aprueba/cambia roles y revoca membresías. Dirección/administración edita contenido y vivo.
- QA y producción usan bases D1 diferentes. El smoke QA usa cuentas ficticias y cabecera protegida; no importa datos en producción.
- El frontend no importa SDK ni servicios Firebase. IA manuscrita queda pendiente; OCR impreso es local.
- Actions ejecuta pruebas API, suite de app, auditoría, smoke HTTPS QA y salud HTTPS productiva sin escribir en producción.
- Falta verificación física prolongada de sincronización, Wake Lock y orientación. No existe administración global para deshabilitar cuentas o transferir propietario de grupo.
