# Putan atharrachaidh iomair-earainn agus uinneag-phopaidse taghaidh le sgroladh bhochd

Cur liosta iomair-earainn `@i18n.site/lang` a-steach, ann an co-bhonn ri `Box` is `Scroll`, gus eòlas atharrachaidh iomair-earainn gun ath-luchdachadh a thoirt.

## Eisimpleir chleachdaidh

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Mìneachadh eadar-aghaidh

- Foillseachadh àbhaisteach `I18n(dom, code_li, pop_dom, onPick)`: ceanglaicheas putan icon iomair-earainn is thilleas `unmount()`
- Foillseachadh ainmichte `i18nOpen(pop_dom, code_li, onPick, onClose)`: fosgail uinneag taghaidh iomair-earainn gu dìreach
