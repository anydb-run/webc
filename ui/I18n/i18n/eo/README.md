# Butono por ŝanĝi lingvon kaj pop-up fenestro por elekto per virtuala rulado

Integru la lingvan liston de `@i18n.site/lang` kaj, kombinte `Box` kun `Scroll`, provizu senrefreŝigan sperton por ŝanĝi lingvon.

## Ekzemplo de uzado

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Priskribo de la interfaĉo

- Defaŭlte eksportas `I18n(dom, code_li, pop_dom, onPick)`: montas la lingvan ikonbutonon kaj redonas `unmount()`
- Nomite eksportas `i18nOpen(pop_dom, code_li, onPick, onClose)`: rekte malfermas la fenestron por elekti lingvon
