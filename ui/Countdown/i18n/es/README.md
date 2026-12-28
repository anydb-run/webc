# Cuenta regresiva circular

El arco negro se acorta con el tiempo y en el centro se muestra el número de segundos restantes. Puede colocarse junto al texto de un botón o usarse de forma independiente.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` devuelve una función de inicio y una función de desmontaje. Al iniciarse, llama inmediatamente a la función de devolución de llamada y, a partir de entonces, actualiza una vez por segundo. Al finalizar, llama a `0` y oculta el círculo.
- `init(seconds, end?)` recibe el número total de segundos y una marca de tiempo opcional de finalización (en milisegundos). Si se omite la marca de tiempo, la cuenta comienza desde el momento actual. Para reanudar una cuenta regresiva existente, se pasan el número total de segundos y la marca de tiempo de finalización originales, y el arco conserva su progreso actual.
- Volver a llamar a `init` reemplaza la cuenta anterior. `init(0)` finaliza de inmediato, y `unmount()` elimina el temporizador y el círculo.
