# Atal diweddaru mewn safle a chychwyn dolenni allanol mewn ffenestr newydd

Offer JS pur ar gyfer y porwr i ddosbarthu dolenni ac atal cliciau; mae dolenni HTML o'r un parth yn cael eu rheoli gan lwybr neu PJAX heb ddiweddaru, tra bo dolenni allanol yn cael eu hagor yn awtomatig mewn ffenestr newydd (ar gyfer y we yn unig).

## Enghraifft defnydd

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Rhyngwyneb allforio

- `selfLink(a, e, skip_li)`: Mae dolenni HTML o'r un parth yn atal nawfio rhagosodedig ac yn dychwelyd `[url, same_doc, hash]` (mae dolenni allanol yn ychwanegu `target="_blank"` a `rel="noopener noreferrer"` yn awtomatig ac yn dychwelyd `null`)
- `linkBind(root, onNav, skip_li)`: Mae'n rhagori digwyddiad `click` ar y cynhwysydd, gyda llofnod y galwad ôl o `(url, same_doc, hash, link)`, yn dychwelyd ffwythiant dadsefydlu
- `DEFAULT_SKIP_LI`: Rhestr ragflaenwyr adnoddau statig y rhaid eu hepgor yn ddiofyn (`/static/`, `/ls/`, `/font/`, ac ati)
