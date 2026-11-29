# Configuración de Firebase · Armonía

La aplicación trae la configuración **pública** del proyecto `armonia-efa82`. No contiene claves privadas. Authentication con correo y Firestore se inicializan al entrar en **Mi cuenta**; se exige correo verificado para usar grupos. Los datos compartidos se guardan en `groups/{groupId}/songs`, `services` y `sessions`. Realtime Database permanece denegada por `database.rules.json` porque la sesión en vivo usa Firestore.

## Publicar las reglas corregidas

La presencia de la sesión necesita actualizar `lastSeen` después de dos minutos sin cambiar `joinedAt`. El archivo [firestore.rules](../firestore.rules) incluye esta corrección; **los tests de emulador no publican reglas en producción**. Con acceso administrativo al proyecto, en Firebase Console → Firestore Database → Rules pega el contenido completo del archivo, publica y comprueba el historial. Como alternativa, con Firebase CLI autenticado y proyecto seleccionado explícitamente: `firebase deploy --only firestore:rules --project armonia-efa82`. No ejecutes un despliegue a otro proyecto por accidente. Las reglas de RTDB siguen cerradas.

Después, usa dos cuentas ficticias verificadas: crea un grupo con la primera, invita y aprueba la segunda; prueba lectura y paso en vivo con dos dispositivos. La suite local `npm run test:firebase` usa exclusivamente el proyecto demo de emuladores, no datos reales.

## Reconocimiento de manuscritos con IA

El botón **Reconocer manuscrito con IA** llama de verdad al SDK `firebase/ai` con Gemini 2.5 Flash. Nunca incluye un token de servidor en la PWA. Para activarlo, en Firebase Console → AI Services → AI Logic configura **Gemini Developer API** para `armonia-efa82`; revisa modelo disponible, cuota gratuita y las condiciones del plan Spark antes de usarlo. Registra la app web en **App Check**, configura reCAPTCHA Enterprise según las indicaciones de Firebase y habilita la exigencia de App Check para AI Logic cuando la prueba funcione. La configuración pública de la app no sustituye esta protección. No añadas facturación ni cambies a Blaze para probar esta función sin decisión expresa.

Cada foto se envía únicamente al pulsar el botón y confirmar el aviso. Se admiten JPG, PNG o WebP hasta 4 MB por página. La respuesta es una **propuesta** de líneas y posibles acordes; la persona debe comparar la foto y corregir todo. Los acordes detectados no se colocan automáticamente. La transcripción manual y el reconocimiento local de texto impreso siguen disponibles si AI Logic no está activado o llega a su límite.

## Almacenamiento y privacidad

La biblioteca personal permanece en `armonia-songs-v1`; la de cada grupo usa una clave local separada y Firestore. Los repertorios también se separan por grupo. Compartir una biblioteca personal requiere confirmación; activar un grupo no envía automáticamente sus cantos personales. Las fotos del historial se conservan en IndexedDB solo al marcar la casilla. El reconocimiento con IA transmite temporalmente la imagen al proveedor; no equivale a conservarla en Firestore. En un dispositivo compartido, cierra sesión y utiliza el respaldo/exportación antes de borrar datos del navegador. El almacenamiento local del navegador no es un cifrado de dispositivo.

## Límites verificados

- Las reglas y el cliente pasaron pruebas de aislamiento y sincronización en Auth/Firestore Emulator.
- No se probó AI Logic contra el proyecto real ni se confirmó la activación del servicio o App Check.
- No se probó todavía el despliegue de reglas en el proyecto real ni una sesión con dos teléfonos físicos.
- Las funciones del SDK Firestore descargan un paquete considerable cuando se entra en la cuenta; la biblioteca local se carga antes y sin él.
