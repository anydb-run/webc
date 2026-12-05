# Contedor lixeiro de barra de desplazamento virtual superposta de dous eixos

Ocultar as barras de desplazamento nativas e debuxar deslizadores flotantes de arrastre nos eixos vertical e horizontal, compatible con Web e Lynx `scroll-view`.

## Exemplo de uso

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parámetros e valor de retorno

- `dom`: nodo anfitrión exterior de altura ou ancho fixo
- `axis`: dirección do desplazamento, `'v'` (vertical) ou `'h'` (horizontal)
- `cls`: nome da clase de estilo adicional
- Devolver `[inner, unmount, sync]`: contedor de contido, función de destrución e función de recálculo de dimensións
