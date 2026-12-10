# NEW BASKET RANDOM 3DS v1.28 · Jugar entre consolas

En ambas 3DS instala la v1.28. Abre Juego rápido y pulsa R para entrar en Entre consolas. Usa arriba y abajo para elegir una fila y los lados para cambiar su valor. Mantén R para cambiar más rápido.

## Dos consolas cerca

1. Elige Cercano / UDS en ambas consolas y pon el mismo código.
2. Quien organiza pulsa A para crear la sala.
3. En la otra consola pulsa X para buscar esa sala y unirte. Si no aparece, vuelve a pulsar X cuando la sala esté abierta.

UDS usa la comunicación local de la 3DS. Puedes usarlo con el Wi-Fi de la consola activado aunque no haya router ni Internet.

## Por Wi-Fi o Internet con IP directa

1. Elige IP directa en ambas consolas y pon el mismo código.
2. El anfitrión pulsa A. La pantalla muestra su IP local y el puerto UDP 52728.
3. La persona invitada pone la dirección IPv4 alcanzable del anfitrión, octeto por octeto, y pulsa X. Si ambos están en la misma red Wi-Fi, es la dirección local que muestra el juego.

Desde redes diferentes, la IP local que muestra la consola pertenece a su red doméstica. La conexión depende de que la red del anfitrión permita recibir UDP 52728 y dirigirlo a su 3DS. Con CGNAT, una red cerrada o un router que no acepte conexiones entrantes, es posible que no se pueda entrar. Si controlas esa red, pide a quien la administra que configure el acceso antes de probarlo. Comparte la dirección y el código únicamente con la otra persona. El código identifica la sala y el modo IP directo no cifra el tráfico.

## Controles y alcance

- L o el botón de salto configurado mueve los jugadores de tu equipo. El anfitrión juega de local.
- El anfitrión puede pausar con START y pedir revancha con A al acabar. SELECT sale de la partida. Si la comunicación deja de llegar, el juego devuelve a la pantalla de conexión.
- Se trata de un partido rápido para dos personas con las reglas habituales. El juego no modifica el progreso de los modos de una persona al jugar en red.
- El juego no incorpora un servidor de emparejamiento, relé para atravesar NAT, chat ni cuentas. El anfitrión hace avanzar la partida y sincroniza los jugadores, balón y marcador.
- Las versiones para PC conservan los modos previos. Los menús nuevos de conexión pertenecen a la compilación 3DS.

## Pruebas

- Protocolo en Linux con UBSan: composición y validación de paquetes, sala, entradas, marcador, rechazo de mensajes de sesiones incorrectas o desordenados, salida y tiempo de espera.
- Dos procesos de Linux con el mismo transporte UDP sobre localhost: creación de sala, controles del invitado, sincronización del marcador y cierre. Se sustituyeron las llamadas a servicios propios de Nintendo por adaptadores de prueba.
- Azahar: arranque y renderizado de ambas pantallas del CXI extraído del CIA y del 3DSX.
- El CIA conserva el ID de la v1.27. Los lanzadores contienen ese mismo CIA.
- Azahar no verificó una conexión entre dos consolas. UDS y los partidos entre redes domésticas distintas quedan pendientes de prueba con dos 3DS físicas. El EXE de Windows se compiló y queda pendiente su ejecución.
