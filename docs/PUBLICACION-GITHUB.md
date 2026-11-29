# Publicación de prueba en GitHub Pages

Subir el contenido de este proyecto a `GjTorres12/Armonia`, rama `main`. En Settings > Pages elegir Deploy from a branch, `main`, `/docs`. La carpeta docs contiene la compilación de Work con un pequeño script de configuración pública Firebase añadido al HTML; el mismo script se añadió al HTML fuente. No se ejecutó una nueva compilación ni se verificó la conexión real en esta sesión.

No utilizar datos reales hasta revisar las reglas y probar sesiones prolongadas. La regla de presencia exige joinedAt reciente en cada actualización; el cliente conserva joinedAt durante los latidos, por lo que tras 120 segundos puede fallar el latido. Se mantienen las reglas originales para que coincidan con las publicadas, pendientes de corrección y pruebas.

Para posteriores compilaciones, ejecutar npm ci y npm run build, copiar el contenido de dist a docs y conservar .nojekyll y la documentación. No subir claves privadas, archivos de cuentas de servicio ni datos de usuarios.
