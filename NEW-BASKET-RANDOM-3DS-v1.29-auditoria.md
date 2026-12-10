# NEW BASKET RANDOM 3DS v1.29

## Cambios de esta versión

La base es el código de la v1.28, que incorpora la v1.25 y las tres actualizaciones posteriores. Se conservan las 27 pistas activas, los 20 personajes, los diez temas PCM, los modos anteriores, el estilo metálico y el identificador de instalación de 3DS.

- **Carrera.** Cuatro clubes ficticios, entre ellos Luces del Turia. El número de ofertas depende de las victorias acumuladas. Cada temporada incluye una liga profesional de cuatro clubes con tres jornadas, otro partido simulado por jornada, clasificación por victorias y diferencia de puntos, y calendario de rivales. Se necesitan dos victorias para pasar a la fase de selección. Si no se alcanza el objetivo, se puede disputar otra liga. Las cinco ranuras guardan por separado el club y los marcadores. Las escenas previas muestran entrenamientos, desplazamiento, firma, preparación, convocatoria y final. Las equipaciones de club se aplican en sus partidos.
- **Túnel.** La transición identifica la fase y anuncia el encuentro especial cada diez victorias. Estos encuentros se juegan en el Estadio de las Naciones y tienen un tope de dificultad. El historial conserva la tabla y añade una gráfica de las diez mejores rachas.
- **Guardado.** Se añadió la migración de la v1.28 al formato ampliado, con validación y recuperación mediante las dos copias locales. Se conserva la carga de las versiones anteriores.
- **Pistas en revisión.** Las doce vistas se renderizan con el motor, sus personajes, canastas y marcadores. El archivo de vistas sirve para aprobar su diseño. Las pistas aún no se pueden seleccionar en el juego. Los 30 PNG del otro archivo corresponden a pantallas de la versión jugable, capturadas con estados de prueba.

## Revisión de los 24 apartados

| Nº | Apartado | Estado y trabajo pendiente |
|---:|---|---|
| 1 | Carrera profesional | Ampliada en v1.29. Perfil, cinco ranuras, seis etapas, ofertas, liga, clasificación, convocatorias, temporadas, premios y escenas. Pendientes conversaciones ramificadas, estadísticas individuales más extensas y distinciones por rendimiento. |
| 2 | Jefes | Los 12 son jugables, con reglas, personajes, presentaciones y premios. Algunos reutilizan pistas musicales. Pendientes temas exclusivos y una comprobación de equilibrio con jugadores. |
| 3 | Torneo personalizado | Tres ranuras, 4/8/16/32 selecciones, participantes humanos/CPU, grupos, eliminatorias, ida/vuelta, reglas, simulación y resultados. Pendientes integrar equipos editados y listas de varias pistas por torneo. |
| 4 | Viaje en el tiempo | Ocho épocas jugables con pistas, música, reglas, uniformes o filtros. Pendiente completar el balón y acabado específico de cada época. |
| 5 | Rey de la pista | Ocho equipos, rotación, clasificación y rondas configurables. Funciona contra la CPU o a dos jugadores en un dispositivo. Pendiente entre consolas. |
| 6 | Eventos | Ocho eventos disponibles en el archivo con recompensas cosméticas. La fecha destaca un evento. Pendiente un calendario real de retos diarios y semanales distintos por fecha. |
| 7 | Museo | Diez salas, inventario, objetos y porcentaje. Pendientes fichas completas y pistas específicas para cada secreto. |
| 8 | Música | Diez temas, pausa, avance, repetición, modo aleatorio, favoritos, lista de partido y barras según la señal. Pendiente medir el audio en hardware físico. |
| 9 | Editor de pistas | Cuatro pistas guardables con nombre, duplicación, edición, borrado y preview. Usa fondos y elementos del juego. |
| 10 | Editor de equipos | Cuatro equipos, escudo, colores, diseños local/visitante, dorsal, aspecto, balón y pista. Jugables desde Creación. Pendiente seleccionarlos en los tres menús solicitados. |
| 11 | Historia | World Tour, partidas con nombre, cuadros de encuentros y escenas animadas. Pendientes un atlas interactivo único y completar las escenas alrededor de cada competición. |
| 12 | Túnel | Ocho fases, rival especial cada diez victorias, récords, tabla, gráfica y continuación entre partidos. Pendiente el historial cronológico completo de cada intento. |
| 13 | Secretos | Hay mapas, equipaciones y premios desbloqueables. Pendientes combinaciones secretas, pantallas alternativas, mensajes y rutas de descubrimiento. |
| 14 | Escenarios | Doce vistas de arte procedural original preparadas para aprobación. Integración y ajuste de rendimiento pendientes. |
| 15 | Física | Aros, tablero y rebotes con contactos de paso fijo, detección de cruce, rozamiento, red y recuperación del balón. Pruebas ejecutadas sobre las 27 pistas. Pendiente una campaña de juego prolongado en consola física y casos extremos adicionales. |
| 16 | Momentos decisivos | Aviso, cambio de música, repetición y estadísticas de racha, distancia y remontada. Pendiente un interruptor único, público e iluminación específicos en todos los escenarios y una pantalla de resumen uniforme. |
| 17 | Menús | Metálicos, con categorías, navegación táctil, novedades, previews e introducción saltable. Pendientes revisar jerarquía, transiciones y señales sonoras de todos los submenús. |
| 18 | Entre consolas | Juego rápido por UDS cercano o IPv4 UDP directo. El anfitrión sincroniza el partido y gestiona la revancha. Pendientes torneos, reglas personalizadas, reconexión y validación física. |
| 19 | Guardado | Dos copias, validación, migración, ranuras de historia, carrera y torneo. Pendientes perfiles completos, exportación/importación guiada y transferencia entre plataformas verificada. |
| 20 | Idiomas y accesibilidad | Ajustes de audio separados, movimiento, destellos, repeticiones y controles alternativos. Pendientes traducción completa, reasignación libre, tamaño de texto y ayudas de contraste y símbolos de equipo. |
| 21 | Rendimiento | Motor de resolución nativa, caché del fondo, recursos reutilizados, límites visuales y perfiles de efectos. Pendientes mediciones físicas de CPU, memoria, audio y FPS en Old/New 3DS. |
| 22 | Calidad | Pruebas automatizadas de código y guardado, ejecución de Linux y comprobación de arranque en Azahar según el informe de esta entrega. Pendientes sesión larga, Windows en ejecución y consolas físicas. |
| 23 | Entrega | CIA, 3DSX, EXE, AppImage, generadores QR, código, recursos, informe y 30 capturas. El EXE y la AppImage son portátiles. El QR se genera con el lanzador en el ordenador para descargar desde FBI en la misma red. |
| 24 | Fases | Esta fase amplía Carrera y Túnel y vuelve a comprobar compilación y migración. Los elementos marcados como pendientes siguen abiertos. |

## Informe de pruebas de la v1.29

| Entorno | Comprobación | Resultado |
|---|---|---|
| Linux, pruebas UBSan | Migración v1.28 con progreso, ofertas por botones y táctil, liga de tres jornadas, promoción, reintento, aislamiento de la quinta ranura y recuperación al dañar el banco más reciente. | Correcta |
| Linux, regresiones UBSan | Pruebas heredadas de Carrera, los 12 jefes, 8 épocas, Rey de la pista, calendario, música, los editores, las 16 combinaciones de torneo, las 7 copas de World Tour, retos, modos arcade y contactos del balón en las 27 pistas. | Correctas |
| Linux, AppImage | Guardar y recuperar desde disco, mezcla de audio, entrada de teclado/ratón, partido, pausa y reanudación. | Correcta |
| Linux, multijugador | Protocolo en memoria y dos procesos intercambiando UDP real en localhost para sala, controles, marcador y salida. | Correcta en localhost |
| Azahar | Arranque y render de ambas pantallas con el CXI extraído del CIA y con el 3DSX. Se comprobó señal de audio en el CXI. | Correcto en prueba breve |
| Paquete CIA | Encabezado de arranque, integridad de ExeFS, icono y banner de HOME. | Correcto |
| Lanzador QR Linux | El servidor local devolvió el CIA byte por byte al solicitar `game.cia`. | Correcto |
| Windows | Se compilaron y verificaron los formatos del EXE x86-64 y el lanzador QR. | Ejecución pendiente |
| 3DS, 3DS XL, New 3DS y 2DS | Arranque desde HOME, ausencia de pitidos, fluidez prolongada, FBI y comunicación inalámbrica real. | Pendiente de hardware |

La conexión remota heredada usa UDP e IPv4 directa y depende de la red. Las pruebas sobre localhost no sustituyen una partida entre redes domésticas o una conexión UDS entre dos consolas.

## Uso del QR

Abre el generador de tu sistema en un ordenador conectado a la misma red que la 3DS. Abre en el navegador la dirección que aparece, deja el generador en marcha y escanea el código mostrado en **FBI → Remote Install → Scan QR Code**. Es el QR de descarga del CIA desde tu ordenador.
