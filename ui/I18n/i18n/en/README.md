# Multilingual Switch Button and Virtual Scroll Selection Pop-up

Integrate the `@i18n.site/lang` language list with `Box` and `Scroll` to provide a language-switching experience without page refresh.

## Usage Example

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## API Description

- Default export `I18n(dom, code_li, pop_dom, onPick)`: Mounts the language icon button and returns `unmount()`.
- Named export `i18nOpen(pop_dom, code_li, onPick, onClose)`: Directly opens the language selection window.
