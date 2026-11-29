# Armonía — Fase 3: editor musical avanzado

## Funciones

- Estructura de cada canto: metadatos, secciones, líneas y acordes separados; cada acorde guarda su nombre y posición en caracteres.
- Rango `anchor.start/end/token` para relacionar acorde con palabra o sílaba. Queda un espacio opcional `anchor.source` para los datos de página, coordenadas y confianza que puede producir el futuro escáner. Las coordenadas de fotografía todavía no se generan.
- Editor: título, autor, categoría, tono, etiquetas, letras, introducción, estrofas, coro, puente y final. Secciones se pueden añadir, renombrar, cambiar de tipo, reordenar y eliminar; las líneas se añaden/eliminan.
- Acordes se insertan desde selección/cursor, se editan con entrada sencilla, plantillas de calidad y control de posición, y se eliminan desde su diálogo. Se validan raíces, calidades e inversiones.
- Calidad de acordes soporta nombres escritos como mayor, menor, `7`, `maj7`, `sus`, `dim` y bajos/inversiones (`G/B`). Raíces americanas y latinas, sostenidos y bemoles.
- Transposición en lector: muestra tono meta y conserva intacta la composición original guardada. La transposición cubre raíz y bajo de inversiones.
- Notación C/D/E o Do/Re/Mi; anotaciones de instrumentos y voces con opciones editables.
- Importar/exportar formato ChordPro. Importador conserva anclajes de acorde con la posición entre corchetes.
- Historial deshacer/rehacer hasta 80 operaciones; autosave local con espera breve e inmediata al salir del editor.
- Vista previa durante la edición; lector con tamaño configurable e impresión, con acordes alineados en fuente monoespaciada.

## Fases anteriores y contenido

La carpeta de trabajo volátil de la sesión anterior no existía al iniciar este entorno. Se reconstruyó el cliente local a partir de la especificación e historia disponible y se incorporaron también los flujos descritos de fases 1 y 2. El cancionero empieza con tres cantos ficticios originales. Los datos previos del navegador no se recuperan automáticamente; los JSON que se hubieran descargado desde la versión anterior pueden importarse y migrarse desde el esquema sencillo de título/autor/letra/categoría/tono.

## Pruebas ejecutadas

- `npm test`: 16 pruebas aprobadas. Incluyen identidad/rutas, creación/guardado por interfaz DOM, anclaje de selección, lectura/transposición, validación de acordes, cifrado, ChordPro, migración de formato, almacenamiento local y pila de historial.
- `npm run build`: compilación de producción Vite aprobada.
- La inspección visual con Chromium no está verificada. El servidor local rechaza la conexión desde el navegador remoto/desktop; el binario Chromium del contenedor no está presente. El test DOM de flujo valida eventos y contenido, no dimensiones/píxeles ni emulación real de pantalla.
- No se conectó Firebase ni servicio externo; se eliminaron solicitudes de fuente web y se usan fuentes del dispositivo.

## Pendiente de fases siguientes

OCR manuscrito y lectura de fotos, sincronización multiusuario, Firebase Auth/Firestore/reglas, backup en la nube, PWA offline completa y pruebas físicas continúan pendientes. Se conserva el anclaje de carácter y rango como base para importar ubicaciones del OCR.
