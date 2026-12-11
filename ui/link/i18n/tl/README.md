# Pag-block ng in-page na walang refresh at pagbubukas ng external link sa bagong window

Isang purong JS na tool para sa browser na nagkakategorya ng mga link at nagba-block ng mga click. Ang mga HTML link na nasa parehong origin ay ipinapasa sa routing o PJAX para sa paghawak nang walang refresh, habang ang mga external link ay awtomatikong inu-set na buksan sa bagong window (para lamang sa Web).

## Mga halimbawa ng paggamit

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Mga exported interface

- `selfLink(a, e, skip_li)`: Pinipigilan ang default na redirect ng mga HTML link na nasa parehong origin at nagbabalik ng `[url, same_doc, hash]` (ang mga external link ay awtomatikong dinadagdagan ng `target="_blank"` at `rel="noopener noreferrer"` at nagbabalik ng `null`)
- `linkBind(root, onNav, skip_li)`: Nagde-delegate ng `click` event sa isang container; ang signature ng callback ay `(url, same_doc, hash, link)`, at nagbabalik ito ng unmount function
- `DEFAULT_SKIP_LI`: Listahan ng mga default na pinangbabayang prefix ng static resource (`/static/`, `/ls/`, `/font/`, atbp.)
