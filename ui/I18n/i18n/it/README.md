# Pulsante di cambio lingua e popup di selezione per lo scorrimento virtuale

Integra la lista di lingue di `@i18n.site/lang` e, combinando `Box` e `Scroll`, offre un'esperienza di cambio lingua senza ricaricamento.

## Uso l'esempio

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrizione dell'interfaccia

- Esportazione predefinita di `I18n(dom, code_li, pop_dom, onPick)`: monta il pulsante dell'icona della lingua e restituisce `unmount()`
- Esportare con il nome `i18nOpen(pop_dom, code_li, onPick, onClose)`: apre direttamente la finestra di selezione della lingua
