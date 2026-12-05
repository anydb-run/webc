# Cnaipe malartaithe teangacha agus pop-up roghnúcháin scrolaithe fhoirmiúil

Comhtháthaigh liosta teangacha `@i18n.site/lang`, agus úsáid `Box` agus `Scroll` chun eispéireas malartaithe teanga gan athnuachan a sholáthar.

## Sampla úsáide

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Sonraíocht an chomhéadain

- As-soláthar réamhshocraithe `I18n(dom, code_li, pop_dom, onPick)`: nascann sé cnaipe deilbhín teanga agus tugann sé `unmount()` ar ais
- As-soláthar ainmnithe `i18nOpen(pop_dom, code_li, onPick, onClose)`: oscailann sé fuinneog roghnúcháin teanga go díreach
