# Armonía · auditoría de cierre, 29 de noviembre de 2026

## Alcance

Se trabajó sobre `main` desde `76b0078`, conservando el cancionero, editor, escáner opcional, usuarios, grupos, cultos, PWA y respaldos. El reconocimiento manuscrito con Gemini sigue opcional por decisión del propietario. No se modificaron datos reales ni el plan Spark.

## Rondas ejecutadas

1. **Funcionalidad.** Se revisaron rutas y controles principales de biblioteca, editor, escáner, cultos, grupos, cuenta y cuaderno; no se automatizó cada combinación de botón y estado. Una prueba de interacción nueva descubrió que salir de una sesión local interrumpía la navegación por llamar `.catch()` sobre un cierre síncrono. Se corrigió y se comprueba que los eventos de red se liberan. El primer canto ahora se selecciona antes de publicar un estado en vivo.
2. **Usuarios y seguridad.** Las pruebas de Auth Emulator cubren alta, verificación de correo, inicio y restablecimiento de contraseña. Las reglas locales se ejercitaron para aislamiento entre grupos, roles, invitaciones, presencia y bloqueo de cambios ajenos. El administrador puede asignar función musical al aprobar una solicitud. El flujo completo de invitación, solicitud pendiente, aprobación y acceso del pianista pasó en Auth y Firestore Emulator; se corrigió la lectura prematura del grupo que Firestore denegaba. El cliente conserva el propietario original cuando otro director edita cantos o repertorios; antes Firestore rechazaba el guardado. La lectura descargada de un grupo solo se habilita automáticamente para el mismo UID autenticado cuando falla la red. La reconciliación conserva copias durante una instantánea de caché y confirma los borrados remotos al recibir el estado del servidor.
3. **Cuaderno y vivo.** Las páginas conservan acordes y letra en la misma cuadrícula monoespaciada. El director publica la primera página correctamente. Los cambios sucesivos se envían en orden y se agrupan cuando llegan más rápido que la red. Se reconsulta el estado al reconectar; al salir se cierran listener, presencia y latido. Wake Lock se solicita al entrar y se recupera al volver a primer plano si el navegador lo permite. La notación latina y americana se elige en el menú. Una prueba de 60 minutos con tres clientes autenticados independientes del SDK contra Firestore Emulator publicó 180 estados y reconectó al pianista al minuto 30: ambos receptores observaron todos los cambios; demora máxima medida 535 ms. Las muestras de heap oscilaron entre 22.2 y 25.5 MiB, sin crecimiento descontrolado en ese proceso. Datos brutos: `docs/evidence/live-soak-60min.json`.
4. **Rendimiento.** Los pases de página actualizan solo la hoja, sin reconstruir toda la aplicación. En Node.js con happy-dom, 500 cambios alternados pasaron de 2.501 s (5.00 ms/cambio) y +540.7 MB de heap a 0.272 s (0.54 ms/cambio) y +14.3 MB, medidos con GC antes/después. Son mediciones del entorno de prueba, no equivalentes a un teléfono. El paquete principal compilado mide 111.33 kB (34.61 kB gzip); Firebase y OCR se cargan por demanda.
5. **Regresión y publicación.** Se recompiló `/docs` y se incrementó la caché del Service Worker a `armonia-static-v11`. La auditoría de dependencias de producción reportó cero vulnerabilidades. El navegador de prueba denegó pantalla completa nativa, pero el botón no bloqueó la lectura: la vista CSS permaneció inmersiva y se pudo pasar al coro. GitHub Pages mostró el nuevo bundle `index-DHvJsOKB.js`; se comprobó el primer canto, el cambio de página y canto, notación latina, inicio/salida de sesión local y guardado de un canto. No hubo errores de consola originados en Armonía; la extensión del navegador emitió avisos propios. Se guardaron capturas reales en `docs/evidence/`.

## Resultados verificables

| Comprobación | Resultado |
| --- | --- |
| `npm test` | 31 aprobadas; 4 pruebas de emulador omitidas en ese comando; 0 fallos |
| `npm run test:firebase` | 12 aprobadas; 0 fallos, incluyendo tres clientes Firestore independientes, un cambio de canto y el flujo completo de invitación/aprobación |
| `npm audit --omit=dev` | 0 vulnerabilidades reportadas |
| Compilación Vite y Pages | Correcta; `/docs` publicado y bundle nuevo observado |
| Respaldo y restauración en Pages | Exportación de cuatro cantos y restauración: ocho cantos visibles; los cuatro originales permanecieron |
| Culto ficticio en Pages | Se programaron dos cantos y el cuaderno avanzó del primer canto al segundo en el orden elegido |
| 500 pases de página en happy-dom | 0.54 ms/pase en promedio; +14.3 MB de heap en el proceso de prueba |
| 60 minutos con tres clientes Firestore Emulator | 180 estados; 0 perdidos; reconexión al minuto 30; demora máxima 535 ms; heap muestreado 22.2–25.5 MiB |
| Android/iPhone/iPad físicos | Pendiente; no se dispone de esos dispositivos aquí |
| Firebase real `armonia-efa82` | No se crearon cuentas ficticias en producción sin correo verificable; las pruebas de reglas son del emulador local, no una lectura de reglas publicadas |

## Riesgos y pasos físicos pendientes

1. Con tres cuentas verificadas reales, iniciar el mismo código desde director, piano y voz en dispositivos distintos; pasar cada sección y canto durante un culto completo.
2. Desconectar y reconectar uno de los teléfonos; comprobar el aviso sin conexión, lectura guardada y recuperación del estado del director.
3. Probar pantalla completa, gestos, Wake Lock, bloqueo de pantalla y orientación en Android, iPhone y tablet. Safari puede negar pantalla completa nativa; la vista CSS sigue inmersiva.
4. Conservar un respaldo JSON fuera del navegador y repetir la restauración en un dispositivo físico de ensayo; la prueba publicada usó únicamente cantos ficticios del navegador de QA.

## Avance estimado

**85 % de preparación para uso durante un culto.** La estimación pondera el funcionamiento implementado, la regresión automatizada, la prueba visual publicada, el respaldo y las pruebas de tres clientes contra emuladores. El 15 % restante corresponde a validar con cuentas y reglas reales de `armonia-efa82`, dispositivos Android/iPhone/iPad, condiciones de red de la iglesia y un culto completo. No representa un porcentaje de cobertura de código ni certifica todas las combinaciones de controles.

No se declara el sistema al 100 % mientras falten estas pruebas físicas y una sesión real prolongada en producción. Las fotografías y canciones del grupo continúan sujetas a las reglas publicadas por el propietario; este informe no certifica su estado remoto.
