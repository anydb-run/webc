# Stadadh gun ùrachadh taobh a-staigh làrach agus fosgladh ceanglaichean taobh a-muigh ann an uinneag ùr

Huidheal JS glan airson brabhsairean gus ceanglaichean a sheòrsachadh agus briogaidhean a stadadh: thèid ceanglaichean HTML bhon dearbh thùs a thoirt seachad do ruithear no PJAX airson gabhail ris gun ùrachadh, agus thèid ceanglaichean taobh a-muigh a shuidheachadh gu fèin-obrachail airson fosgladh ann an uinneag ùr (airson an taobh Web a-mhàin).

## Eisimpleir cleachdaidh

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eadar-aghaidhean air an cur a-mach

- `selfLink(a, e, skip_li)`：Stadaidh e leum bunaiteach ceanglaichean HTML bhon dearbh thùs agus tilleidh e `[url, same_doc, hash]` (airson ceanglaichean taobh a-muigh, cuiridh e `target="_blank"` agus `rel="noopener noreferrer"` ris gu fèin-obrachail agus tilleidh e `null`)
- `linkBind(root, onNav, skip_li)`：Dèan iomairt air tachartas `click` anns an t-àireamh, is e `(url, same_doc, hash, link)` comharra an fhreagairt, agus tilleidh e gnìomh dì-dhèanamh
- `DEFAULT_SKIP_LI`：Liosta ro-làimh de roghainnean-rois goireasan stèidhichte ri leum thairidh (`/static/`, `/ls/`, `/font/`, msaa)
