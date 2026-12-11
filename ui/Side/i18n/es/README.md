# Side: Panel lateral deslizante

Componente de cajón lateral deslizante con mimetismo de vidrio, que incorpora desplazamiento virtual mediante `ui/Scroll`, cierre por máscara, atajo de teclado Esc y cierre mediante gestos de deslizamiento en dispositivos móviles.

## Uso

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contenido del cajón'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parámetros

- `dom`: Contenedor padre donde se montará el nodo del cajón.
- `side`: Dirección del deslizamiento. Opciones: `'left'` (predeterminado), `'right'`, `'top'`, `'bottom'`.
- `render(body, close)`: Función de devolución de llamada para renderizar el contenido. Puede devolver una función de limpieza.
- `onClose`: Función de devolución de llamada que se ejecuta al cerrarse.

Devuelve `{ open, close, toggle, isOpen, body, sync, unmount }`.
