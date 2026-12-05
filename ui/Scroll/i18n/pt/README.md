# Contêiner leve de barra de rolagem virtual sobreposta para duas extremidades

Oculte a barra de rolagem nativa e desenhe controles deslizantes flutuantes e arrastáveis nos eixos horizontal e vertical, compatível com `scroll-view` do Web e do Lynx.

## Exemplo de uso

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parâmetros e valores de retorno

- `dom`: Nó hospedeiro com altura ou largura fixa no nível externo
- `axis`: Direção da rolagem, `'v'` (vertical) ou `'h'` (horizontal)
- cls: classe de estilo adicional
- Retorna `[inner, unmount, sync]`: contêiner de conteúdo, função de destruição e função de recálculo de dimensões
