# Armonía

Cancionero y repertorios para grupos de alabanza. PWA de Nexora Systems, en español. La biblioteca personal funciona sin conexión; autenticación, grupos y sesiones compartidas usan Cloudflare Workers y D1.

## Desarrollo

```sh
npm ci
npm test
npm run dev
```

El escáner reconoce texto impreso localmente con Tesseract cuando el navegador lo permite; también puedes transcribir manualmente. El reconocimiento de escritura manuscrita con IA está pendiente y no bloquea las demás funciones.

El código fuente está en `src/`; el icono PWA está en `public/icons/`. El adaptador en línea está en `src/cloudflare-client.js`, el Worker en `cloudflare/api-candidate.mjs` y las migraciones D1 en `cloudflare/migrations/`. GitHub Pages compila esta rama y actualiza `main/docs`, conservando manuales y archivos.

El backend de prueba usa únicamente QA y cuentas ficticias. No copies contenido de QA a producción.
