# Auditoría final · fases 1–10

Fecha del candidato: 28 de noviembre de 2026.

## Evidencia

- `npm test`: compilación de producción y 21/21 pruebas aprobadas.
- La regresión de canciones, editor y lector sigue aprobada.
- Dos instancias `BroadcastChannel` intercambian canto/sección/línea y presencia local.
- ZIP de fase 3 íntegro; SHA-256 verificado antes de cambios.
- Browser remoto devolvió `net::ERR_CONNECTION_REFUSED` en `127.0.0.1:5173` y `localhost:5173`; Vite sí arrancó localmente, pero el browser aislado no accedió. Sin inspección visual exitosa.

## Pendientes y riesgos

1. Tesseract español local se ejecutó en una imagen impresa de prueba y leyó texto con 91 % de confianza. El modelo no se especializa en manuscritos o acordes musicales; no se afirma esa capacidad.
2. Firebase Auth, separación entre iglesias, backup remoto y sincronización entre dispositivos no están activos. BroadcastChannel abarca pestañas del mismo navegador/origen.
3. Reglas no probadas en Firebase Emulator; falta prueba en equipos móviles reales y varias redes.
4. Cantos de muestra son ficticios/originales. Revisar derechos de cualquier letra importada.
5. localStorage/IndexedDB pueden borrarse o llenarse; respaldar antes de cambiar dispositivo.

## Conclusión

Máximo desarrollo local sin pago, publicación, claves expuestas ni funciones simuladas. No tratar como servicio multiiglesia seguro ni sincronización remota lista para culto hasta configurar y probar Firebase y OCR.
