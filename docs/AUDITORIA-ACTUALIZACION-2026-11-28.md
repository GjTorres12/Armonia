# Armonía · auditoría de actualización

Fecha del trabajo: 28 de noviembre de 2026 (hora del usuario). Base: `main` en `8e4ed80`. No se sustituyó el proyecto. Se regeneró `/docs` desde `src` y se preservó la clave `armonia-songs-v1` de las bibliotecas personales.

## Problemas corregidos

| Área | Hallazgo y cambio |
| --- | --- |
| Compilación | Una declaración duplicada de `localPersistSongs` impedía compilar el código fuente. Se quitó y se regeneró el sitio sin parches manuales del bundle. |
| Inicio y rendimiento | La cuenta inicializa Firebase al abrirse; el cancionero no descarga el SDK de Firestore al abrir la portada. La búsqueda actualiza solo los resultados, sin recrear toda la aplicación por tecla. Se retiró el desenfoque costoso de las capas principales. |
| Vista previa | La inspección de la página publicada detectó un cierre HTML incorrecto que expulsaba el panel de vista previa fuera de la cuadrícula del editor. Se corrigió y se añadió una regresión que comprueba que el panel permanece en la segunda columna. |
| Lectura y editor | Aumentaron tamaños de texto y superficies táctiles; se añadieron botones para las siete notas latinas en el diálogo de acordes; se conserva el ajuste y la transposición. Se mantiene el foco de teclado. |
| Grupos | Cantos y repertorios locales se guardan por grupo. La biblioteca personal no se envía al entrar; compartirla requiere confirmación. Las acciones de edición se ocultan a músicos sin rol de dirección. El cierre de sesión restaura la biblioteca personal. |
| En vivo | El listener de teclas ya no se instala nuevamente en cada render. La presencia puede renovar su latido pasado dos minutos; reconectar a una presencia existente no cambia `joinedAt`. Un director que entra en una sesión existente no reinicia su canto. El músico puede consultar el estado actual con **Volver a sincronizar**. |
| Escáner | El reconocimiento local de impreso sigue disponible. Se incorporó un adaptador real opcional de Firebase AI Logic para manuscritos, con confirmación previa al envío, validación de respuesta y candidatos de acorde que se revisan manualmente. No se inventan acordes. |
| Dependencias y PWA | Una dependencia de gRPC transitiva antigua provocaba 4 avisos altos en `npm audit --omit=dev`; el override actualiza gRPC y la auditoría final reportó 0. El service worker usa una versión nueva y conserva bajo demanda los recursos OCR. |

## Pruebas ejecutadas

- `npm test`: compilación correcta, 24 aprobadas, 0 fallidas, 3 de emulador omitidas en ese comando. Incluye CRUD/editor/lectura/transposición, búsqueda sin reconstrucción del DOM, selección de nota, OCR local de una imagen impresa y validación del formato de respuesta manuscrita. La prueba de formato **no** es una prueba del servicio de IA.
- `npm run test:firebase`: 10 aprobadas, 0 fallidas con Authentication y Firestore Emulator; incluye dos grupos aislados, roles, sesión propagada a otro cliente y latido después de dos minutos. Los mensajes `PERMISSION_DENIED` del registro son rechazos deliberados esperados.
- `npm audit --omit=dev`: 0 vulnerabilidades reportadas tras actualizar la dependencia transitiva. Resultado dependiente de los avisos disponibles al momento de la ejecución.
- `git diff --check` sobre código y documentos fuente: sin errores de espacio (el bundle del proveedor contiene espacios en literales generados).

## Tamaño de la compilación

La página inicial carga JS de ~104 kB sin comprimir (~32 kB gzip) y CSS de ~40 kB (~9 kB gzip). Firebase Firestore permanece diferido hasta el uso de la cuenta y alcanza ~699 kB sin comprimir (~182 kB gzip). Los recursos de OCR local ocupan aproximadamente 6.7 MB para su primera descarga. Estos son tamaños de paquetes, no una medición de tiempo de carga, memoria o batería en un teléfono.

## Pendiente de validación externa

1. Publicar el archivo `firestore.rules` actualizado en el proyecto real; el commit de GitHub no despliega las reglas.
2. Activar Firebase AI Logic con Gemini Developer API y App Check en `armonia-efa82`, confirmar cuota del plan Spark y probar fotos manuscritas autorizadas. La ruta se compiló y se validó su parser, pero no hubo llamada al proyecto real ni medición de exactitud.
3. Probar la sesión en dos teléfonos físicos bajo la red del culto, reconexión, teclado/pedal Bluetooth y uso prolongado. La sincronización entre dos clientes de emulador sí se probó.
4. La interfaz de escritorio publicada se inspeccionó con navegador real y se guardaron capturas del editor y escáner en el ZIP. Falta validar contraste, tamaños y navegación en Android/iPhone/tablet físicos.
5. Confirmar en el navegador que los cantos personales existentes sobreviven a la actualización. El código conserva la clave y solo agrega otras para grupos; no se dispone de los datos del usuario para ejecutar una migración real.

Esta auditoría no declara completada la lectura fiable de cualquier manuscrito ni el despliegue de reglas, que dependen de la consola y pruebas físicas.
