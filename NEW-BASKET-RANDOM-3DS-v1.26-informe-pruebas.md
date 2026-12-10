# Informe de pruebas · v1.26

| Entorno | Resultado |
|---|---|
| Linux x86-64 | El AppImage pasa su autoprueba de guardado y lectura, mezcla de música y efectos, ratón escalado, navegación con teclado, partido, pausa y reanudación. |
| Núcleo del juego · Linux | Las pruebas con UBSan cubren la migración de un banco v1.25 y la recuperación tras dañar el banco más reciente, los cinco proyectos de carrera, seis victorias con avance de temporada, doce jefes, ocho épocas, las puntuaciones de Rey de la pista, calendario y controles de música. |
| Regresión · Linux | Siete copas, reintentos, Mundial, Túnel de 100 victorias, guardados World Tour con nombre, migraciones históricas, 30 desafíos, Contrarreloj, reglas aleatorias, favoritos, entrenamiento y pruebas de rebote, aro y tablero en las 27 pistas. |
| Azahar | Ejecución del CXI extraído del CIA con ambas pantallas y muestras PCM, entrada gradual de audio, comprobación del arranque silencioso con L + R y arranque del 3DSX. El recorrido automatizado principal contiene 3600 llamadas al bucle del emulador. |
| Windows x86-64 | Ejecutable compilado. Wine quedó bloqueado por los permisos de su socket, por lo que la ejecución en Windows queda pendiente. |
| Instalador QR | Ejecutables para Windows y Linux con el mismo CIA incluido. El servidor Linux entrega el archivo exacto por HTTP. |
| Nintendo 3DS / XL, New 3DS y 2DS | Pendiente. No hay consolas físicas disponibles en este entorno. |
| Capturas | Treinta PNG de las dos pantallas generados con el código de dibujo del juego, más una galería. |

El CIA mantiene el identificador de v1.25 y supera la verificación de las secciones de arranque y banner. Las pruebas del núcleo simulan resultados para comprobar las ramas de progresión. Azahar complementa esas pruebas ejecutando el código ARM y la salida gráfica y sonora.
