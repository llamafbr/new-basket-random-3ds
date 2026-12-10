# NEW BASKET RANDOM 3DS v1.30 · Beyond the Court

La versión parte de la v1.29. La actualización narrativa se incorpora a sus cinco ranuras de Carrera. Se conservan el identificador de instalación de 3DS, las 27 pistas jugables, los 20 aspectos deportivos y los diez temas originales.

## Cómo entrar

En el menú principal, abre **Experiencia completa → Historia y carrera → Carrera profesional**. Crea un jugador con **X** si la ranura está vacía. En la ficha o entre partidos, pulsa **R** para entrar en la habitación. Desde el vestíbulo de Carrera también puedes pulsar **Y** para abrir una escena pendiente. En las escenas, usa **A** para avanzar, las flechas y **A** para responder, o la pantalla táctil. **B** o **START** omiten la secuencia. Puedes seguir disputando partidos desde el vestíbulo.

## Incorporado

- Siete capítulos con 21 planos y ocho personajes recurrentes. La liga, la convocatoria, la recuperación tras una derrota importante y el primer título marcan la disponibilidad de escenas. «La leyenda» incluye un montaje con las fotos de los hitos registrados.
- Conversaciones con decisiones guardadas por ranura. La elección tiene efectos diferenciados sobre el vínculo y la reputación. La prensa recuerda lo que elegiste entrenar y el veterano puede recordar tu regreso al gimnasio. El momento de recuperación depende de los resultados.
- Habitación con dos iluminaciones, lluvia nocturna y objetos que aparecen después de hitos. Da acceso a las escenas, el teléfono, el álbum y la ficha de equipación.
- Ocho aplicaciones locales en el teléfono. Mensajes y titulares consultan el resultado o el progreso actual. Contactos permite recorrer el reparto, la agenda consulta la etapa y la temporada, y la galería abre el álbum. La red es una ficción local.
- Ocho hitos automáticos, incluidos el debut, la primera victoria, la convocatoria, el título y la remontada. Se recoge el día y mes del calendario cuando están disponibles. Los hitos previos a esta versión no reciben fechas inventadas. Volver a ver una escena en el álbum no modifica elecciones.
- Fondos originales dibujados en el motor, retratos derivados de los aspectos existentes, lluvia y parallax por capas. Se usa el ajuste de movimiento y la banda sonora existente cambia según el capítulo. La escena dibuja a resolución nativa; no necesita archivos de vídeo.
- Guardado retrocompatible. La parte nueva del archivo se lee aparte. Los aspectos, trayectoria, clubes, monedas y demás datos de v1.29 se conservan.

## Alcance pendiente

La renovación cubre la narrativa de Carrera. Sigue pendiente ampliar el rediseño al juego completo, ofrecer biografías y estilos de juego individuales más extensos, añadir más situaciones cotidianas y un calendario con eventos narrativos encadenados. Las decisiones tienen efectos puntuales en la historia, no cambian los atributos ni los resultados de los partidos. La retransmisión deportiva completa, las animaciones nuevas durante partidos, las cámaras con zoom continuo y los ambientes y temas narrativos nuevos quedan abiertos. Quedan pendientes los perfiles y mediciones de rendimiento en Old y New 3DS. Las doce pistas propuestas en v1.29 siguen pendientes de aprobación.

## Pruebas

- Linux: prueba de la AppImage con entrada, audio, guardado en disco y pausa. Pruebas con UBSan para migración de v1.29, independencia de ranuras, interacción táctil, diálogo condicionado, omisión con START, recuerdos, fecha y relectura. Regresiones de liga, editores, red simulada y contactos del balón en las 27 pistas.
- Azahar: comprobación breve de arranque y vídeo en las dos pantallas con el binario extraído del CIA y con el 3DSX. Se comprobó señal de audio en el binario extraído del CIA.
- CIA: comprobación de integridad, icono, banner y encabezado de arranque. El lanzador QR de Linux sirve ese mismo CIA.
- Windows: se compiló el ejecutable y el lanzador QR; queda pendiente ejecutarlos en Windows.
- 3DS física: quedan pendientes instalación, pruebas largas, mediciones de carga y evaluación de audio en hardware real.
- Galería: 33 capturas del renderizador con estados de prueba preparados. La lámina muestra nueve de ellas.
