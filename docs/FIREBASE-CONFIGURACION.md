# Firebase en Armonía

Armonía puede trabajar localmente sin cuentas. Para colaboración entre dispositivos, se conecta a un proyecto Firebase que administra la iglesia. Esta entrega no incluye credenciales, no despliega reglas y no se conecta a un proyecto real.

## Servicios realmente utilizados

- **Firebase Authentication:** correo y contraseña, verificación de correo y recuperación. Los grupos requieren cuenta verificada.
- **Cloud Firestore:** grupos y miembros, invitaciones temporales, cantos y repertorios compartidos, estado de la sesión en vivo y presencia con latido de 30 segundos. El conteo ignora presencias sin latido reciente.
- **Realtime Database:** desactivado. `database.rules.json` bloquea lectura y escritura; la aplicación no inicializa el SDK. El modo en vivo utiliza Firestore porque sus reglas pueden validar la membresía y el rol con documentos del mismo grupo. Para introducir RTDB se necesita una fuente de roles confiable del lado servidor y repetir las pruebas de reglas.

## Preparación de un proyecto

1. En Firebase crea un proyecto y agrega una aplicación web. Habilita Authentication con correo/contraseña y crea Firestore.
2. En Firestore publica `firestore.rules`. Mantén `database.rules.json` con denegación total mientras RTDB no esté implementado.
3. En Armonía abre **Administración → Firebase** e ingresa `apiKey`, `authDomain`, `projectId` y `appId` de la aplicación web. Son identificadores públicos del cliente; **nunca pegues claves de cuenta de servicio, contraseñas administrativas ni secretos**.
4. Crea una cuenta, abre el correo de verificación y vuelve a Armonía. Pulsa **Ya verifiqué** si la pantalla aún muestra el estado anterior.
5. Crea un grupo remoto. Para importar biblioteca o repertorios que ya estaban guardados localmente, toca el botón correspondiente y confirma explícitamente el envío.
6. Un integrante crea su cuenta, abre una invitación vigente y solicita ingreso. La administración aprueba su membresía y función.
7. En cada dispositivo, inicia sesión, selecciona el grupo y activa **Alabanza en vivo**. El director puede iniciar la sesión con un código de seis cifras; los demás se unen con ese código. Firestore propaga el canto, sección y línea.

Las canciones y repertorios nuevos se sincronizan mientras el grupo remoto está activo. Las fotos del escáner permanecen en IndexedDB del dispositivo y no se envían a Firebase. Sin red se mantiene la copia local; la sincronización se reanuda cuando Firestore restablece la conexión.

## Pruebas locales con Emulator Suite

```sh
npm ci
npm run test:firebase
```

El comando usa únicamente el proyecto demo `demo-armonia-tests` y arranca Auth en el puerto 9099 y Firestore en 8080. No contacta un proyecto Firebase real. La suite comprueba aislamiento entre iglesias, permisos de roles, presencia propia, recepción de una actualización en tiempo real, alta y verificación de cuenta, recuperación de contraseña y operaciones de la aplicación para grupos, cantos, repertorios y sesiones.

Para abrir la app contra esos emuladores, inicia `firebase emulators:start --only auth,firestore --project demo-armonia-tests`, configura `emulatorHost` como `127.0.0.1` en Administración y usa la PWA desde la misma computadora. En un teléfono reemplaza esa dirección por la IP privada de la computadora dentro de una red de pruebas confiable. No expongas puertos de emuladores a Internet.

## Límites antes del uso real

- Hace falta conectar el proyecto de la iglesia, publicar reglas y revisar su configuración y cuotas.
- La sincronización entre dispositivos se comprobó con emuladores locales, no sobre una instancia productiva ni teléfonos reales.
- RTDB no se usa; Firestore cubre las funciones remotas verificadas.
- No se ha configurado App Check ni un servidor de confianza. Las reglas limitan el acceso a los datos, pero antes de invitar usuarios reales hay que revisar la consola y restringir las claves de cliente por dominio cuando corresponda.
