# Side: Panel lateral deslizante

Componente de cajón lateral deslizante con mimetismo de vidrio, que incorpora desplazamiento virtual mediante `ui/Scroll`, cierre por máscara, atajo de teclado Esc y cierre mediante gestos de deslizamiento en dispositivos móviles.

## Puntos clave de integración

Pase el host y `render(body, close)` para crear el cajón, y llame a `open()` para mostrarlo. `close()` oculta el cajón pero conserva su contenido, y ejecuta opcionalmente `onClose()`. Para eliminarlo de forma permanente, llame a `unmount()`, lo que también ejecutará la lógica de limpieza devuelta por la función de renderizado del contenido.

## Uso

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contenido del cajón'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parámetros

- `dom`: Contenedor padre donde se montará el nodo del cajón.
- `render(body, close)`: Función de devolución de llamada para renderizar el contenido. Puede devolver una función de limpieza.
- `side`: Dirección del deslizamiento. Opciones: `'left'` (predeterminado), `'right'`, `'top'`, `'bottom'`.
- `onClose`: Función de devolución de llamada que se ejecuta al cerrarse.

Devuelve `{ open, close, toggle, isOpen, body, sync, unmount }`.
