# Tlačítko pro přepínání jazyků a vyskakovací okno pro výběr virtuálního posuvu

Integrujte seznam jazyků `@i18n.site/lang` a pomocí komponentů `Box` a `Scroll` nabídněte přepínání jazyka bez načítání stránky.

## Příklad použití

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Popis rozhraní

- Ve výchozím nastavení exportuje `I18n(dom, code_li, pop_dom, onPick)`: připojí tlačítko s jazykovou ikonou a vrátí `unmount()`
- Jmenovaný export `i18nOpen(pop_dom, code_li, onPick, onClose)`：Přímo zobrazit okno pro výběr jazyka
