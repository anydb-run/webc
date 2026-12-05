# Botón de cambio de idioma e xanela emerxente de selección con desprazamento virtual

Integra a lista de idiomas de `@i18n.site/lang` e combina `Box` e `Scroll` para ofrecer unha experiencia de cambio de idioma sen recargar a páxina.

## Exemplo de uso

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrición da interface

- Por defecto, exporta `I18n(dom, code_li, pop_dom, onPick)`: monta o botón coa bandeira do idioma e devolve `unmount()`
- Exporta por nome `i18nOpen(pop_dom, code_li, onPick, onClose)`: mostra directamente a xanela de selección de idioma
