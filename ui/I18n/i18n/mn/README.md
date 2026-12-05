# Олон хэлний солих товч болон виртуал гүйлгээний сонголтын цонх

`@i18n.site/lang` хэлний жагсаалтыг нэгтгэж, `Box` болон `Scroll`-ыг ашиглан хуудсыг шинэчлэхгүйгээр хэл солих боломж бүрдүүлнэ.

## Хэрэглээний жишээ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Интерфейсийн тайлбар

- `I18n(dom, code_li, pop_dom, onPick)`-ийг default-аар экспортолдог: хэлний дэлгэцийн товчийг холбож, `unmount()`-ийг буцаана
- `i18nOpen(pop_dom, code_li, onPick, onClose)`-ийг нэрлэсэн экспортоор гаргадаг: хэл сонгох цонхыг шууд гаргана
