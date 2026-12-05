# Buton i ndërrimit shumëgjuhës dhe dritare zgjedhjeje me rrëshqitje virtuale

Integron listën e gjuhëve `@i18n.site/lang`, duke bashkëlidhur `Box` dhe `Scroll` për një përvojë ndërrimi gjuhe pa rifreskim.

## Shembull përdorimi

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Përshkrimi i ndërfaqes

- Eksporti i parazgjedhur `I18n(dom, code_li, pop_dom, onPick)`: monton butonin e ikonës së gjuhës dhe kthen `unmount()`
- Eksporti me emër `i18nOpen(pop_dom, code_li, onPick, onClose)`: hap direkt dritaren e zgjedhjes së gjuhës
