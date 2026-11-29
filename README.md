# Armonía — Nexora Systems

Cancionero web adaptable para preparar canciones y acordes para el equipo de alabanza.

## Estado local actual

- Fase 1: identidad propia, menú, inicio adaptable, tema claro/oscuro, icono y manifest de instalación.
- Fase 2: crear, editar, duplicar y eliminar cantos; categorías, etiquetas, tonalidad, búsqueda, favoritos, recientes, JSON local y lectura/impresión.
- Fase 3: editor musical con acordes anclados a rangos de texto, secciones, transposición, cifrado latino/americano, anotaciones, ChordPro, deshacer/rehacer y guardado automático.
- Fase 4: entrada múltiple, comparación, conservación opcional en IndexedDB y OCR local español Tesseract. Reconoce texto impreso; la escritura manuscrita y acordes requieren revisión y no se inventan.
- Fase 5: Firebase Authentication configurable, verificación de correo, grupos e invitaciones remotas; requiere las credenciales de tu proyecto.
- Fase 6: programación de cultos y repertorios locales, con sincronización Firestore al activar un grupo; compartir contenidos existentes requiere confirmación.
- Fase 7: modo en vivo por Firestore para miembros verificados y activos; requiere que el canto esté compartido. Sin Firebase, `BroadcastChannel` conecta solo pestañas del mismo navegador.
- Fases 8–10: PWA/service worker, respaldo local, registro de actividad, documentación, reglas de ejemplo y publicación futura en GitHub Pages.
- Tres cantos ficticios originales para pruebas; no se importan letras protegidas.

Las canciones mantienen una copia local en el navegador y pueden sincronizarse con Firestore al activar un grupo Firebase. Favoritos y fotos siguen locales; las fotos solo se conservan con consentimiento. El proyecto no contiene credenciales privadas ni una instancia Firebase activa. Haz respaldo antes de borrar datos del navegador.

## Ejecutar

Requiere Node.js 20+ y npm.

```sh
npm ci
npm run dev
npm test
npm run test:firebase
npm run preview
```

La compilación queda en `dist/`; `vite.config.js` utiliza rutas relativas para futura publicación bajo GitHub Pages. El repositorio y la publicación se dejan para una decisión posterior.

## Editor

- Selecciona una palabra o sílaba en una línea y toca **＋ Acorde**. También puedes poner el cursor en una posición. Si no seleccionas texto, el editor intenta reconocer la palabra cercana.
- Mueve el acorde con el control de posición; toca el acorde para cambiarlo o eliminarlo.
- Las secciones usan `[Estrofa 1]`, `Coro`, `Puente`, `Introducción` y `Final` como títulos editables.
- El panel de vista previa refleja los cambios. La acción **ChordPro** permite exportar o importar archivos `.pro`.
- El lector permite transponer a otra tonalidad sin sobrescribir la tonalidad original, cambiar el cifrado, subir/bajar tamaño de letra e imprimir.

## Estructura de acorde y OCR futuro

Cada línea guarda el texto y una lista de acordes. El acorde usa `at` como índice de carácter y `anchor: {start, end, token}` como rango explícito del texto asociado. El objeto puede ampliarse con metadatos de escáner en `anchor.source`, como página, caja normalizada y confianza, sin cambiar la posición manual existente.

## Límites

La vista previa web de esta sesión no quedó disponible por aislamiento de red local (`ERR_CONNECTION_REFUSED`). El DOM y la compilación se probaron automáticamente. Las pruebas no sustituyen las verificaciones en dispositivos físicos. Revisa `docs/FASES-4-10.md`, `docs/MANUAL-USUARIO.md` y los informes de auditoría para límites y pasos detallados.

## Firebase

La conexión Auth/Firestore fue ejercitada con Emulator Suite, pero requiere un proyecto propio y reglas desplegadas para operar con teléfonos reales. Sigue [docs/FIREBASE-CONFIGURACION.md](docs/FIREBASE-CONFIGURACION.md). RTDB está desactivado con reglas de denegación total. El reconocimiento manuscrito avanzado sigue pendiente de un modelo HTR español-musical validado. Consulta el [informe final](docs/INFORME-AUDITORIA-RONDAS-1-5.md).
