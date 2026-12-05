# Contenedor ligero de barras de desplazamiento superpuestas para ambos extremos

Ocultar la barra de desplazamiento nativa y dibujar controles deslizantes flotantes y arrastrables en los ejes horizontal y vertical, compatible con `scroll-view` de Web y Lynx.

## Ejemplo de uso

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parámetros y valores de retorno

- `dom`: Nodo anfitrión con altura o anchura fija en el nivel exterior
- `axis`: dirección de desplazamiento, `'v'` (vertical) o `'h'` (horizontal)
- cls: nombre de clase de estilo adicional
- Devuelve `[inner, unmount, sync]`: el contenedor de contenido, la función de destrucción y la función de recálculo de dimensiones.
