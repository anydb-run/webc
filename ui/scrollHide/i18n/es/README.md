# Ocultar al desplazarse hacia abajo y mostrar al desplazarse hacia arriba

Monitorea la dirección del contenedor de desplazamiento y, mediante un umbral de debounce, activa el estado de plegado o visibilidad de la barra de navegación o la barra de herramientas flotante.

## Puntos clave de integración

Los parámetros obligatorios son el contenedor de desplazamiento y `onChange(hidden, floated)`. `offset` determina la posición a partir de la cual comienza a flotar, y `delta` define cuánto desplazamiento es necesario para cambiar el estado de visibilidad. El callback solo se dispara cuando el estado cambia; al salir de la página, se invoca la función de desvinculación que se devolvió.

## Ejemplo de uso

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parámetros y valor de retorno

- `scroll_view`: Elemento del contenedor de escucha de desplazamiento
- `onChange(hide)`: Callback de cambio de estado; al ocultar por desplazamiento hacia abajo se pasa `true`, al mostrar por desplazamiento hacia arriba se pasa `false`
- `offset = 48`: Umbral de seguridad superior; mientras la distancia de desplazamiento no supere este valor, el elemento permanece siempre visible
- `delta = 6`: Umbral de paso de debounce para filtrar micro vibraciones y evitar parpadeos frecuentes
- Devuelve la función de limpieza `unmount()` para desvincular la escucha de desplazamiento
