# Manual de administración · Armonía

1. Registra una cuenta y guarda el código de recuperación.
2. Crea el grupo; esa cuenta es administrador principal y no puede ser retirada.
3. Comparte invitaciones solo con integrantes autorizados.
4. Aprueba solicitudes y asigna la función inicial.
5. En **Integrantes del grupo**, cambia funciones o revoca accesos.
6. Solo administración/dirección modifica canciones, repertorios y estado en vivo.

Las cuentas usan nombres de usuario. No hay correo ni verificación externa. Cambiar contraseña revoca todas las sesiones previas. Los códigos de recuperación se guardan como hash y se usan una vez.

Cuentas y datos compartidos usan D1 producción **armonia-db**. QA **armonia-qa** contiene fixtures y nunca se importa a producción. Biblioteca personal y digitalizaciones viven en el navegador; usa exportación JSON para trasladarlas.

La sincronización HTTP consulta canciones/repertorios cada 7 s, vivo cada 1.5 s y presencia cada 30 s. No se usan Durable Objects porque su consumo requiere plan de pago. Workers Free permite 100,000 solicitudes diarias compartidas por cuenta. Un director y cinco lectores durante una hora pueden consumir alrededor de 21,000 solicitudes; vigila el uso conjunto de Cloudflare.
