# Cosc ar uasdathú laistigh den suíomh agus oscailt naisc sheachtracha i bhfuinneog nua

Uirlis JS íon do chlasáil naisc agus bac a chur ar chliceálacha ar thaobh an bhrabhsálaí; tugtar naisc HTML den bhunús céanna in láimh don rútaíocht, agus osclaítear naisc sheachtracha i bhfuinneog nua go huathoibríoch (do leaganacha gréasáin amháin).

## Príomhphointí comhtháthaithe

Má tá roinnt naisc dhinimiciúla sa chomhpháirt, nasc an fheidhm `linkBind(root, onNav)` uair amháin. Glacann `onNav` an seoladh sprioc, an bhfuil sé ar an leathanach céanna, an t-ancra agus an nasc bunaidh. Ní gá é a nascadh arís ar leatháin a ghlacann an [rútaíocht](https://webc.site/zh/ui/router) leo cheana. Nuair a dhíshuiteáiltear an comhpháirt, feidhmigh an fheidhm dí-nascaithe a thugtar ar ais.

## Sampla úsáide

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Comhéadan easpórtála

- `selfLink(a, e, skip_li?, local?)`: Cuireann sé bac ar naisc HTML den bhunús céanna an gluaiseacht réamhshocraithe a dhéanamh agus tugann sé ar ais `[url, same_doc, hash]` (cuirtear `target="_blank"` agus `rel="noopener noreferrer"` leis go huathoibríoch i gcás naisc sheachtracha, agus tugtar `null` ar ais)
- `linkBind(root, onNav, skip_li?, local?)`: Seolann sé an teagmhas `click` trí an comhpháirt; is é `(url, same_doc, hash, link)` sinéad an chomhghairdeais, agus tugtar fheidhm díshuiteála ar ais
- `DEFAULT_SKIP_LI`：Liosta réamhshocraithe de réimíreanna acmhainní statacha a ngearrtar tharstu (`/static/`、`/ls/`、`/font/` etc.)
- Is é `false` luach réamhshocraithe `local`. Nuair a dhéantar réamhamharc comhad áitiúil, cuir `true` chun naisc bunbhealaigh agus naisc anclraigh den chaoi chéanna a bhac.
