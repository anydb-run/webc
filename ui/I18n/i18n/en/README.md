# Language switcher button and virtual-scrolled selector modal

Combines `@i18n.site/lang` with `Box` and `Scroll` for live no-reload language switching.

## Usage Example

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## API

- Default export `I18n(dom, code_li, pop_dom, onPick)`: Mounts trigger button and returns `unmount()`
- Named export `i18nOpen(pop_dom, code_li, onPick, onClose)`: Opens selector modal programmatically
