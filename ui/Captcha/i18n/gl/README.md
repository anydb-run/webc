# Verificador de voo nebuloso

Mira a lenda dinámica laranxa na tarxeta de fondo branco, arrastra o avión de combate da parte inferior para apuntar ao disco voador co patrón idéntico e preme para disparar. Ao manter o acerto contra o mesmo disco voador durante 300 milisegundos, redúcese unha barra. Se solta, move ou cambia de obxectivo, a parte da barra de vida non consumida rebotará. Na segunda redución de vida, o disco voador escollerá aleatoriamente un dos outros catro discos para intercambiar de posición. Segue a borda luminosa para re-apuntar ao patrón orixinal; ao consumir as catro barras, o disco será destruído. Cada partida dura 25 segundos. A barra da conta atrás pasa de verde a amarelo e, nos últimos 5 segundos, ponse vermella e parpadea suavemente. Ao destruír un obxectivo equivocado, fallar na verificación ou esgotar o tempo, a tarxeta de fondo branco mostrará «Verificación non superada». Prema en «Prema aquí para outra partida» para obter un novo exercicio.

- Nos dispositivos táctiles, pode apuntar e disparar simultaneamente con dous dedos. No escritorio, arrastre o avión co ratón e prema F ou o botón de disparo para atirar.
- Se a obtención do exercicio, a descodificación da lenda ou a espera de envío superan os 8 segundos, a operación actual interrúmpese; prema en reintentar para obter un novo exercicio. As operacións xa enviadas non se reenvían automaticamente.
- Cando a xanela perde o foco, detense a mostra e a renderización. Mentres se espera a activación da xanela, móstrase o botón de inicio; ao volver a ter o foco, retómase automaticamente. A conta atrás segue; se xa se esgotou o tempo, ao volver á páxina permanecerá na páxina de reintento.
- A frecha laranxa apunta á lenda SVG en 2D. O patrón de partículas tridimensionais dentro do disco voador comeza nun ángulo aleatorio e xira unha volta completa arredor do eixe vertical, en bucle. O xogo renderízase mediante [Captcha3d](../Captcha3d); ao cambiar de idioma, mantéñense o exercicio actual, a posición de apuntado e o progreso.

## Integración

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` devolve `[id, hint, field]`. O identificador da pregunta ten 16 bytes, o patrón é un Blob SVG e os datos do xogo son un Uint8Array.
- `submit(id, commands, trace, signal)` devolve `[PASS]` ou `[RETRY]`. A resposta de fallo non inclúe un novo exercicio. As excepcións de rede lánzanse directamente.
- `commands` consta dun byte cada 50 milisegundos. A traxectoria é `[tipo de entrada, duración en milisegundos, puntos de mostraxe]`; cada punto inclúe os milisegundos transcorridos desde o envío, as coordenadas horizontal e vertical relativas ao cadro e un marcador de interrupción. Só se rexistra o punteiro de toda a páxina durante a actividade da pregunta actual, conservando como máximo 63 puntos. Se non se reciben eventos de movemento, a lista de puntos queda baleira.
- Chame a `unmount()` para limpar os escoitadores, as animacións, a dirección do patrón e as solicitudes pendentes. Ao pechar a xanela emerxente devolve false; ao completarse correctamente, devolve true.

A demostración local chama a Wasm dentro dun Worker, o que resulta axeitado para probar as operacións. Para realizar a verificación no servidor, use [Captcha.api](../Captcha.api).
