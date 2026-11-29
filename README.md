# Armonía

Cancionero y repertorios para grupos de alabanza. PWA de Nexora Systems, en español. La biblioteca personal funciona sin conexión; Firebase Authentication y Firestore permiten grupos y sesiones en vivo. Realtime Database permanece cerrado.

## Desarrollo

```sh
npm ci
npm test
npm run test:firebase
npm run dev
```

Para publicar en GitHub Pages se usa `main` y `/docs`. Regenera la compilación con `npx vite build --outDir docs --emptyOutDir false`. El código fuente está en `src/`; el icono de la PWA en `public/icons/`. Lee [el manual](docs/MANUAL-USUARIO.md), [la configuración Firebase](docs/FIREBASE-CONFIGURACION.md) y [la auditoría](docs/AUDITORIA-ACTUALIZACION-2026-11-28.md).

El escáner local usa Tesseract para texto impreso. El adaptador opcional de Firebase AI Logic analiza una foto manuscrita tras consentimiento y devuelve propuestas revisables; no coloca acordes automáticamente. La activación del proveedor, App Check y las pruebas físicas se indican en la configuración.
