# Captcha de vuelo en nebulosa

Observa el ejemplo dinámico de color naranja en la tarjeta de fondo blanco y arrastra el caza inferior para apuntar al platillo volante que tenga el mismo patrón; mantén pulsado para disparar. Si aciertas continuamente al mismo platillo durante 300 ms, se resta una barra de vida. Al soltar, alejar el apuntado o cambiar de objetivo, la parte no descontada de la barra de vida se recupera. Durante el segundo descuento, el platillo intercambia su posición con otro de los cuatro platillos restantes. Sigue el borde iluminado para volver a apuntar al patrón original y destrúyelo tras descontar las cuatro barras. Cada partida dura 25 s. La barra de cuenta atrás pasa de verde a amarillo y, en los últimos 5 s, se vuelve roja y parpadea levemente. Si destruyes el objetivo incorrecto, la verificación falla o se agota el tiempo, la tarjeta de fondo blanco muestra «Verificación fallida». Solo al hacer clic en «Haz clic aquí para jugar otra partida» se obtendrá una nueva pregunta.

- En pantallas táctiles, puedes apuntar y disparar simultáneamente con dos dedos. En escritorio, arrastra el caza con el ratón y mantén pulsada la tecla F o el botón de disparo para disparar.
- Si la obtención de la pregunta, la decodificación del ejemplo o el envío tardan más de 8 s, la operación actual se interrumpirá. Solo al hacer clic en «Reintentar» se obtendrá una nueva pregunta. Las operaciones ya enviadas no se reenvían automáticamente.
- Al perder el foco, se detienen el muestreo y el dibujo. Mientras esperas a que la ventana vuelva a activarse, se muestra un botón de inicio; al recuperar el foco, el proceso se reanuda automáticamente. La cuenta atrás continúa; si ya se ha agotado el tiempo, al volver a la página seguirás en la pantalla de reintentar.
- La flecha naranja apunta al ejemplo SVG bidimensional. El patrón de partículas tridimensional dentro del platillo comienza a girar alrededor de su eje vertical desde un ángulo aleatorio y completa una vuelta entera en bucle. El juego se renderiza mediante [Captcha3d](../Captcha3d); al cambiar de idioma, se conservan la pregunta actual, la posición de apuntado y el progreso.

## Integración

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` devuelve `[id, hint, field]`. El identificador de pregunta ocupa 16 bytes; el elemento gráfico es un Blob SVG y los datos del juego son un Uint8Array.
- `submit(id, commands, trace, signal)` devuelve `[PASS]` o `[RETRY]`. Las respuestas de fallo no incluyen una nueva pregunta. En caso de error de red, se lanza una excepción directamente.
- `commands` contiene un byte por cada 50 milisegundos. La trazada es `[tipo de entrada, duración en ms, puntos de muestreo]`; cada punto incluye los milisegundos transcurridos desde el envío, las coordenadas X y Y relativas al lienzo y un marcador de punto de interrupción. El puntero de toda la página solo se registra durante la vigencia de la pregunta actual, con un máximo de 63 puntos. Si no se reciben eventos de movimiento, la lista de puntos queda vacía.
- La llamada a `unmount()` limpia los oyentes, las animaciones, la referencia del elemento gráfico y las solicitudes pendientes. Al cerrar el modal devuelve false; al aprobarse devuelve true.

La demostración local ejecuta Wasm en un Worker; es útil para probar la interacción. Para la validación en servidor, utilice [Captcha.api](../Captcha.api).
