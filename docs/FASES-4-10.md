# Armonía · fases 4–10

Se conservó el código del ZIP de fases 4–10 y se extendió en cinco rondas de mejora. El informe actualizado con pruebas, límites y auditoría está en [INFORME-AUDITORIA-RONDAS-1-5.md](INFORME-AUDITORIA-RONDAS-1-5.md).

## Funciones implementadas y límites

- **Fase 4 · Escáner:** admite varias fotos, las muestra para comparación, ofrece OCR español local con Tesseract, confidence y cajas, y crea cantos editables. Las fotos son opcionales y se guardan localmente. El modelo probado reconoce texto impreso; no reconoce de forma fiable letra manuscrita ni acordes musicales. No inventa acordes.
- **Fase 5 · Usuarios y grupos:** perfiles locales más Firebase Authentication, grupos remotos, roles, invitaciones y aprobación de integrantes. La protección remota solo opera cuando el propietario configura Firebase y publica las reglas.
- **Fase 6 · Cultos:** calendario y orden del repertorio, tonalidad por presentación, duplicación, eliminación y participantes. Los repertorios pueden sincronizarse con Firestore tras activar un grupo.
- **Fase 7 · En vivo:** Firestore transmite canto, sección, línea y presencia a los miembros activos. El modo local por `BroadcastChannel` solo une pestañas del mismo navegador. Los cantos existentes en un dispositivo se suben solo al confirmar **Compartir biblioteca local**; para dirigir a distancia el canto debe estar compartido con el grupo.
- **Fase 8 · PWA y sin conexión:** incluye manifiesto, service worker, almacenamiento del navegador y recursos locales. No se completó una prueba en teléfonos reales. Los SDK de OCR y Firebase cargan cuando se usan.
- **Fase 9 · Respaldos y seguridad:** exporta/restaura datos locales; las reglas de Firestore aplican el aislamiento por grupo y función. Las fotos escaneadas permanecen en el dispositivo. No hay servidor de administración ni App Check configurado.
- **Fase 10 · Documentación:** ZIP incluye fuentes, build `dist/`, pruebas, reglas, guía Firebase, manual y este informe. No se creó repositorio ni publicación.

## Verificación visual

Se intentó servir y abrir la aplicación desde el navegador conectado; la inspección devolvió `ERR_CONNECTION_REFUSED`. El Chromium del entorno es un lanzador sin el binario apuntado y el runtime Playwright no tiene un navegador descargado. Se verificó la compilación, generación DOM y flujos de interfaz con Happy DOM. Por ello no se certifica inspección visual real de la pantalla en esta ejecución.

## Uso local

```bash
npm ci
npm test
npm run test:firebase
npm run dev
```

Para Firebase, consulta [FIREBASE-CONFIGURACION.md](FIREBASE-CONFIGURACION.md). La aplicación está preparada para GitHub Pages con `base: './'`, pero no se publicó.
