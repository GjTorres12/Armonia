# Manual de usuario · Armonía local

## Antes de empezar

La información se guarda dentro del navegador en el que usas Armonía. Para tener una copia fuera del dispositivo, ve a **Administración local → Respaldo completo** y descarga el JSON. En digitalización, activa **Conservar las fotografías originales** solo si quieres almacenarlas localmente.

## Digitalizar una página

1. Abre **Escáner** y selecciona varias fotos o usa la cámara desde el selector del teléfono.
2. Compara las miniaturas con el cuaderno.
3. Si el navegador ofrece un detector de texto, pulsa **Intentar detector**. Comprueba y corrige toda letra detectada. El detector puede no estar disponible y no reconoce acordes manuscritos de manera garantizada.
4. Escribe la letra en **Transcripción revisada**. No añadas acordes dudosos.
5. Pulsa **Revisar en el editor musical** para corregir letra y colocar acordes a mano. Para conservar la digitalización, pulsa **Guardar digitalización**.
6. En el historial pulsa **Comparar** para ver original y transcripción. Si no activaste la casilla, las imágenes originales no se conservaron.

## Crear y editar cantos

En **Cancionero**, crea cantos, filtra por categoría/tono, busca texto o autor y marca favoritos. En el editor, selecciona palabra o sílaba y pulsa **＋ Acorde**. Puedes cambiar la posición, transponer en lectura, ajustar tamaño y notación, deshacer/rehacer, importar/exportar ChordPro o imprimir.

## Crear un grupo local

Para equipos solo locales, **Mis grupos** permite guardar perfiles en este navegador; sus códigos no invitan teléfonos ni verifican identidad. Para colaboración real, abre **Administración → Firebase**, conecta un proyecto propio, crea una cuenta verificada y un grupo remoto. Genera una invitación, aprueba el ingreso solicitado y asigna la función. Antes de una sesión remota, comparte los cantos necesarios con el grupo; el envío de la biblioteca existente pide confirmación. Consulta [Firebase](FIREBASE-CONFIGURACION.md) para preparar Authentication, Firestore y reglas.

## Programar un culto

En **Cultos**, indica título y fecha/hora, selecciona canciones y participantes. Cambia el tono de cada canción, usa flechas para cambiar orden o arrastra un renglón en navegadores de escritorio. **Duplicar** crea un repertorio reutilizable. **Compartir** envía/descarga un archivo JSON del repertorio; no sincroniza el grupo por red.

## Modo alabanza en vivo

1. Abre **Alabanza en vivo**, ingresa el mismo código en las pestañas que quieres conectar y pulsa **Unirse / iniciar**.
2. Elige canto y sección. Usa **Anterior/Siguiente**, las teclas de página/flechas, pantalla completa o Wake Lock si el navegador lo admite.
3. Este candidato sincroniza pestañas del mismo origen y perfil mediante `BroadcastChannel`. No sincroniza teléfonos distintos ni a través de internet.
4. Sin conexión a internet puedes seguir leyendo lo descargado; el estado de sincronización remota no está habilitado.

## Instalar como PWA

Sirve el proyecto por HTTPS o en `localhost`, abre el menú del navegador y elige **Instalar** o **Añadir a pantalla de inicio**. El service worker almacena archivos de la aplicación para volver a abrirla sin red después de una primera carga completa. Prueba en cada dispositivo porque la instalación depende del navegador.

## Restaurar una copia

Ve a **Administración local**, selecciona un respaldo Armonía JSON y restáuralo. Los cantos se añaden con nuevos IDs como copias para proteger los que ya están. Las fotos solo se restauran si fueron incluidas en el archivo. Conserva el respaldo en lugar seguro.
