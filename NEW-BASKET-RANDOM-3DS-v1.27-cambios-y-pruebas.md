# NEW BASKET RANDOM 3DS v1.27 · Torneos y creación

Entra desde Más → Jugar → Creación. Usa arriba y abajo para elegir editor y los lados para cambiar de ranura.

- Pistas. Cuatro ranuras con nombre, vista previa, copia a una ranura libre y borrado en dos pasos. El editor reutiliza 27 fondos y permite cambiar suelo, diseño de aro, luces, lluvia, nieve, polvo, partículas, público, decoración, música y gravedad.
- Equipos. Cuatro ranuras con colores, nacionalidad, escudo por patrones, equipación local y visitante, jugador, dorsal mostrado en el editor, balón y pista local. El editor permite probar el equipo contra CPU o en la misma máquina con dos jugadores.
- Torneos. Tres ranuras, 4/8/16/32 selecciones, grupos de cuatro o eliminatorias, ida y vuelta, asignación de plazas humanas, resultados CPU simulados, dificultad, objetivo de puntos, reglas y pistas del juego o del editor. Se guardan los resultados y el siguiente partido. Pase por puntos de grupo, con desempate por orden de inscripción. En eliminatorias gana el mejor marcador agregado y, si hay empate, la plaza originalmente local.
- Compatibilidad. Se preservan las partidas de v1.26 y anteriores. El CIA conserva el ID de la aplicación en HOME.

## StreetPass y multijugador

StreetPass está diseñado para intercambios que pueden suceder en reposo. Podría servir para compartir una tarjeta o un reto para jugar más tarde. Una partida en directo necesita un canal como UDS y un protocolo para sincronizar entradas, comprobar que ambas simulaciones coinciden y recuperar la conexión. Esta versión conserva las partidas para dos en el mismo dispositivo. El intercambio StreetPass y las salas UDS quedan fuera del binario mientras no se implemente y valide la conexión.

Referencias: https://docs.mikage.app/StreetPass/ y https://www.3dbrew.org/wiki/NWM_Services.

## Verificación

- Linux: autoprueba del AppImage y pruebas del núcleo con UBSan para los editores, duplicado, borrado confirmado, migración de v1.26, los 16 formatos de torneo y la reanudación tras un partido local.
- Azahar: arranque y dibujo de ambas pantallas del CXI y del 3DSX.
- Windows: EXE compilado. La ejecución en Windows real sigue pendiente.
- Nintendo 3DS física: instalación y uso pendientes de verificación.
- Las nueve capturas muestran estados del renderizador del juego.

## Pendiente

La integración directa de equipos creados desde los menús clásicos y en el selector de participantes de torneos queda pendiente. Los editores permiten probarlos desde Creación. También siguen pendientes los doce escenarios originales, las ampliaciones narrativas y de Carrera, los secretos, las mejoras avanzadas de accesibilidad y guardado, y las pruebas y optimización específicas para consolas físicas.
