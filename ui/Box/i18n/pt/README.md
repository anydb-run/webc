# Caixa de diálogo modal (suporte a sobreposição, botão de fechamento e fechamento com Esc)

Camada modal com efeito de vidro fosco para centralização, com suporte a conteúdo de cartão personalizado e callback de fechamento.

## Exemplo de uso

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Conteúdo do aviso')
  $add(card, title)
  return () => {}
})
```

## Descrição dos parâmetros

- `render(card, boxClose)`: anexa o conteúdo da caixa de diálogo e pode retornar uma closure de limpeza
- `dom`: contêiner de destino para anexação, por padrão usa `$root()`
- `cls`: classes adicionais ao nó raiz `.Box` (ex.: `Wide` para caixa de diálogo larga)
- `onClose`: callback de notificação após o fechamento da caixa de diálogo
- `closable`: se permite fechamento pela sobreposição, pelo botão no canto superior direito e pela tecla `Esc`, por padrão `true`
