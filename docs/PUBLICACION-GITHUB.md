# Publicación de Armonía en GitHub Pages

Repositorio: `GjTorres12/Armonia`, rama `main`, carpeta `/docs`. El código fuente está en `src/`; la carpeta `docs/` contiene la compilación para Pages y manuales. Para regenerarla: `npm ci`, `npm test`, `npm run test:firebase`, `npx vite build --outDir docs --emptyOutDir false`. Elimina primero los archivos obsoletos de `docs/assets/` para que el service worker solo cachee la versión vigente. Conserva manuales y `docs/.nojekyll`.

No publiques claves privadas ni cuentas de servicio. La configuración web pública de Firebase está en `src/firebase-client.js`. Las reglas se publican por separado en Firebase Console o CLI; un commit en GitHub no actualiza automáticamente Firestore. Revisa [FIREBASE-CONFIGURACION.md](FIREBASE-CONFIGURACION.md) antes de invitar personas reales.

Después de cada actualización verifica la ruta `https://gjtorres12.github.io/Armonia/`, recarga tras la activación del nuevo service worker y comprueba que los cantos personales existentes continúen en el navegador. La separación de grupos añade claves nuevas sin eliminar `armonia-songs-v1`.
