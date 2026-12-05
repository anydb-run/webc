# Ventana modal emergente (compatible con máscara, botón de cierre y cierre con Esc)

Capa modal semitransparente para centrado, con soporte para contenido de tarjeta personalizado y callback de cierre.

## Ejemplo de uso

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenido del aviso')
  $add(card, title)
  return () => {}
})
```

## Descripción de los parámetros

- `render(card, boxClose)`：monta el contenido de la ventana emergente y puede devolver una función de limpieza para cerrarla
- Contenedor de destino al que se adjunta; por defecto, utiliza `$root()`
- `cls`: Clase adicional que se añade al nodo raíz `.Box` (por ejemplo, `Wide` para una ventana emergente ancha)
- `onClose`: Callback de notificación tras cerrar la ventana emergente
- `closable`: Indica si se permite cerrar la superposición mediante el botón de la esquina superior derecha o la tecla `Esc`. El valor predeterminado es `true`.
