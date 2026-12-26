---
publish: false
---

# OVNIs de cristal y cazas de arco orbital

Juego independiente que muestra cinco OVNIs. Arrastra el caza para apuntar y mantén pulsado para disparar. Cada impacto resta una celda de energía y los OVNIs esquivan lateralmente.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` es un dato de 5761 bytes generado por el lado del problema, que contiene la fase inicial del movimiento y la luminosidad de patrones almacenados de forma intercalada. El componente no accede a la respuesta correcta, a la leyenda ni a la red.
- `onBreak(commands, input, x, y)` recibe el registro de operaciones, el tipo de entrada y la posición de rotura. El sistema de coordenadas es 1000 × 1200. El tiempo agotado dispara `onExpire()`. Solo se dispara uno de los dos resultados.
- `setActive(false)` libera las teclas y detiene el renderizado; el tiempo sigue transcurriendo. Para el desmontaje se usa `drop()`.
- WebGPU se encarga de la nebulosa, las reflexiones de los cristales y las carrocerías de los OVNIs. Al reducir los efectos dinámicos, ante la pérdida del dispositivo o la ausencia de WebGPU, se conservan OVNIs planos, los patrones y los mismos controles.
- Los textos los proporciona el diccionario del componente. El deslizador y la descripción comparten el punto medio horizontal; al cambiar de idioma, se actualizan in situ el texto, los nombres de accesibilidad y los números de la cuenta atrás.
