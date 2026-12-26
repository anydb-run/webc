# Atal diweddaru mewn safle a chychwyn dolenni allanol mewn ffenestr newydd

Offer dosbarthu dolenni ac rhwystro cliciau mewn JS pur ar gyfer porwr; mae dolenni HTML o'r un tarddiad yn cael eu hystyried gan y router, ac mae dolenni allanol yn agor mewn ffenest newydd yn awtomatig (ar gyfer y we yn unig).

## Pwyntiau allweddol integreiddio

Pan fydd sawl ddolen ddeinamig yn y cynhwysydd, rhwymwch `linkBind(root, onNav)` unwaith yn unig. Derbynir gan `onNav` y cyfeiriad targed, a yw'n yr un dudalen, yr anker a'r ddolen wreiddiol. Nid oes angen rhwymo eto ar dudalennau sydd eisoes dan reolaeth [y router](https://webc.site/zh/ui/router). Gweithredwch y ffwythiant dad-rwymo a ddychwelir wrth ddad-rhwygo'r cynhwysydd.

## Enghraifft defnydd

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Rhyngwyneb allforio

- `selfLink(a, e, skip_li?, local?)`: Melltitha'r ystum rhagorol ar gyfer dolenni HTML o'r un tarddiad a dychwelir `[url, same_doc, hash]` (ar gyfer dolenni allanol, ychwanegir `target="_blank"` a `rel="noopener noreferrer"` yn awtomatig a dychwelir `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Ymlyna digwyddiad `click` i'r cynhwysydd; mae'r arwyddiad adgymal yn `(url, same_doc, hash, link)` a dychwelir ffwythiant dad-rhwygo
- `DEFAULT_SKIP_LI`: Rhestr ragflaenwyr adnoddau statig y rhaid eu hepgor yn ddiofyn (`/static/`, `/ls/`, `/font/`, ac ati)
- Mae `local` yn `false` yn ddiofyn. Wrth ragolwgio ffeiliau lleol, mae pasio `true` yn rwystro dolenni llwyfan craidd a dolenni anker o'r un protocol.
