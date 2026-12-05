# Modal (admet caput, botó de tancament i tancament amb Esc)

Capa modal translúcida per centrar contingut, compatible amb targetes personalitzades i una funció de retorn per tancar-la.

## Exemple d'ús

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contingut de l'avís')
  $add(card, title)
  return () => {}
})
```

## Descripció dels paràmetres

- render(card, boxClose)：munta el contingut del modal i pot retornar una clausura de neteja
- dom：contenedor de muntatge; per defecte, utilitza `$root()`
- cls：classes addicionals que s’afegeixen al node arrel `.Box` (per exemple, `Wide` per a un modal ample)
- onClose：callback de notificació després de tancar el modal
- closable：indica si es permet tancar-lo mitjançant la superposició, el botó superior dret o la tecla `Esc`; per defecte, `true`
