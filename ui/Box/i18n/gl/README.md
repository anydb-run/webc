# Diálogo modal (admite cuberta, botón de peche e pechar con Esc)

Capa modal centrada con efecto de vidro esmerecido que admite contido de carta personalizado e callback de peche.

## Exemplo de uso

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contido de aviso')
  $add(card, title)
  return () => {}
})
```

## Descrición dos parámetros

- `render(card, boxClose)`: monta o contido do diálogo e pode devolver unha closure de limpeza
- `dom`: contedor obxectivo de anclaxe, por defecto úsase `$root()`
- `cls`: nomes de clase adicionais engadidos ao nodo raíz `.Box` (p. ex., `Wide` para diálogo amplo)
- `onClose`: callback de notificación tras pechar o diálogo
- `closable`: se se permite pechar por cuberta, botón superior dereito ou `Esc`, por defecto `true`
