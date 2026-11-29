# Armonía · informe de cinco rondas y auditoría

Fecha: 28 de noviembre de 2026. Se trabajó sobre el ZIP recuperado de fases 4–10; el SHA-256 comprobado del archivo fuente inicial fue `7e23501936981475c330f61257cc81c7ac5330275321da8e5077dabccf104d7e`. No se creó un repositorio, no se publicó la aplicación ni se conectó un proyecto Firebase real.

## Cinco rondas ejecutadas

1. **OCR local:** se empaquetaron Tesseract.js, wasm y el modelo español. El flujo fotográfico admite páginas múltiples, previsualiza las fotos, guarda las originales solo con consentimiento y conserva cajas, líneas, confianza y candidatos revisables. Se probó con una imagen de texto impreso. No es reconocimiento de escritura manuscrita ni de música.
2. **Firebase y reglas:** Authentication por correo/verificación/recuperación, creación y selección de grupos, invitaciones temporales y control de roles con Firestore. RTDB quedó desactivado y con denegación total.
3. **Sincronización:** se probaron las funciones reales del cliente con Authentication y Firestore Emulator: grupo, canto, repertorio, sesión y snapshots. Se corrigió la aprobación de miembros para que no intentara modificar un índice de usuario ajeno.
4. **Interfaz y rendimiento:** el OCR y los SDK Firebase pasan a carga diferida; el paquete inicial de la app mide 98.6 kB sin comprimir (30.7 kB gzip) y CSS 32.3 kB (7.6 kB gzip). Se aumentaron controles táctiles y campos, se hizo visible el foco de teclado, se ajustó el rail de acordes a la fuente de la letra y se evitó que los pedales capturen flechas al escribir.
5. **Auditoría final:** se endurecieron permisos de presencia y estado en vivo, se actualizó documentación/manual, se ejecutaron regresiones, se auditó la lista de dependencias en modo offline y se verificaron ZIP/checkpoints.

## Resultados reproducibles

| Ejecución | Resultado |
|---|---:|
| `npm test` | Build correcto; 23 aprobadas, 0 fallidas, 3 pruebas de emulador omitidas en este comando normal. Las 3 se ejecutan en el comando Firebase. |
| `npm run test:firebase` | 9/9 aprobadas, 0 fallidas con Auth + Firestore Emulator. |
| Integración Firestore | Dos grupos aislados; escrituras según rol; aprobación solo por administración; presencia solo propia y con fecha reciente; cambio remoto visible por snapshot; operaciones reales del cliente para crear grupo/canto/repertorio/sesión. |
| Firebase Auth Emulator | Alta, verificación, restablecimiento de contraseña e inicio de sesión. |
| OCR local | Tesseract reconoció una prueba impresa en español. No certifica HTR ni acordes manuscritos. |
| `npm audit --offline --omit=dev` | 0 vulnerabilidades reportadas en el metadato local disponible. Es una consulta offline; no confirma avisos publicados después de ese caché. |
| `unzip -t` | Copias Ronda 3, 4 y ZIP final íntegros; las copias Ronda 1 y 2 se conservaron. |

Las líneas `PERMISSION_DENIED` que aparecen durante la suite Firebase corresponden a intentos deliberados que las pruebas esperan que las reglas rechacen. Los emuladores finalizaron con código 0.

## Revisión de seguridad

- Firestore requiere cuenta con correo verificado y membresía activa del grupo.
- Lectura/escritura separadas por iglesia/grupo; solo dirección/administración editan cantos, repertorios y estado en vivo.
- Solo administración aprueba integrantes; una solicitud no se convierte en miembro por crear un índice de usuario.
- Invitaciones tienen token aleatorio, rol limitado y caducidad; no se permite enumerar invitaciones.
- Presencia solo permite el documento del usuario autenticado, campos acotados, rol igual al de membresía y marcas de tiempo recientes.
- La sesión no acepta índices negativos ni un canto que el grupo no tenga compartido.
- Cualquier ruta sin regla específica queda denegada. RTDB mantiene `.read: false` y `.write: false`.
- Configuración Firebase del cliente no contiene secretos privados. No hay `.env`, cuenta de servicio, endpoint OCR externo ni carga remota de fotos.

No se desplegaron estas reglas a Firebase. Antes de datos reales se debe publicar y revisar `firestore.rules` dentro del proyecto de la iglesia, configurar Auth, cuotas y dominios autorizados, y probar con cuentas/dispositivos reales. No se configuró App Check ni backend de confianza.

## Rendimiento y calidad de interfaz

Vite genera una advertencia porque el chunk Firestore pesa 645 kB (163 kB gzip). Se carga solo cuando se usa una función Firebase; no forma parte del paquete base inicial. El motor OCR también se difiere hasta abrir el escáner, aunque su modelo español local ocupa cerca de 2 MB comprimido y el runtime wasm unos 4.5 MB en la distribución. Esto evita pagar ese costo hasta que se usa el escáner, pero su primera ejecución requiere descargar/cachear esos recursos locales.

El código inicial está verificado por compilación y pruebas de DOM/flujo. No se pudo hacer una inspección visual real: el navegador conectado devolvió `ERR_CONNECTION_REFUSED`; el lanzador Chromium apunta a un binario inexistente y Playwright no tiene navegador instalado en este entorno. La interfaz no está certificada en Android/iOS/tablets físicos.

## Funciones verificadas y pendientes

**Verificadas:** CRUD y modelo musical; transposición, ChordPro, undo/redo; persistencia local de canciones y datos de escáner; OCR local de texto impreso; autenticación Firebase de emulador; aislamiento de reglas; sincronización de Firestore por snapshots entre identidades emuladas; publicación y lectura de la sesión; build de producción y regresiones de interfaz DOM.

**Pendientes por credenciales, infraestructura o muestras reales:** modelo HTR español entrenado y validado en cuadernos manuscritos; reconocimiento fiable de acordes y notas escritas; proyecto Firebase de la iglesia y reglas publicadas; sesión con teléfonos físicos por Internet; App Check/backend confiable; despliegue/validación en GitHub Pages e instalación iOS/Android real; revisión visual con un navegador funcional. No se presenta OCR impreso como reconocimiento manuscrito.

## Activación externa exacta

1. Crear un proyecto Firebase, añadir app Web, activar correo/contraseña y Firestore.
2. Publicar reglas desde la consola o Firebase CLI con `firestore.rules`; mantener RTDB cerrado.
3. Copiar los campos de configuración Web (`apiKey`, `authDomain`, `projectId`, `appId`) en **Administración → Firebase**. No introducir claves de cuenta de servicio.
4. Crear/verificar cuenta, crear grupo, aprobar integrantes y activar el mismo grupo en cada dispositivo.
5. Confirmar el envío de biblioteca/repertorios existentes; después, iniciar el modo en vivo. Se requiere HTTPS para instalación PWA y enlaces de invitación.
6. Para manuscritos, integrar un backend propio o proveedor HTR con credenciales del lado servidor y evaluar con páginas autorizadas. La entrega no incluye ese servicio ni envía imágenes a ningún servicio externo.

## Copias recuperables

`checkpoints/rounds/Armonia-Ronda-1.zip` a `Armonia-Ronda-5.zip` conservan los cierres de ronda. El ZIP final contiene código fuente, distribución `dist/`, assets de OCR, reglas, pruebas, documentación y las copias de las rondas.
