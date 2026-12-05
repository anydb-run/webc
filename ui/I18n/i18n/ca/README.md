# Botó de canvi de llengües i finestral de selecció amb desplaçament virtual

Integra la llista de llengües de `@i18n.site/lang`, combinant `Box` i `Scroll` per oferir una experiència de canvi de llengua sense recàrrega.

## Exemple d'ús

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descripció de la interfície

- Exportació per defecte `I18n(dom, code_li, pop_dom, onPick)`: munta el botó d'icona de llengua i retorna `unmount()`
- Exportació amb nom `i18nOpen(pop_dom, code_li, onPick, onClose)`: obre directament el finestral de selecció de llengua
