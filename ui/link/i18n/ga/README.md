# Cosc ar uasdathú laistigh den suíomh agus oscailt naisc sheachtracha i bhfuinneog nua

Uirlis íon JS don bhrabhsálaí chun naisc a aicmiú agus cliceanna a chosc; tugtar naisc HTML den bhunús céanna do rútháil nó do PJAX le láimhseáil gan uasdathú, agus socraítear naisc sheachtracha go huathoibríoch le hoscailt i bhfuinneog nua (le haghaidh an ghréasáin amháin).

## Sampla úsáide

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Comhéadan easpórtála

- `selfLink(a, e, skip_li)`：Cuireann naisc HTML den bhunús céanna cosc ar an léim réamhshocraithe agus filleann sé `[url, same_doc, hash]` (cuirtear `target="_blank"` agus `rel="noopener noreferrer"` leis go huathoibríoch i gcás naisc sheachtracha agus filleann sé `null`)
- `linkBind(root, onNav, skip_li)`：Déanann sé seachfhreastal ar an eachtra `click` ar an gcoimeádán; is é `(url, same_doc, hash, link)` síniú na haischlice, agus filleann sé feidhm díshuiteála
- `DEFAULT_SKIP_LI`：Liosta réamhshocraithe de réimíreanna acmhainní statacha a ngearrtar tharstu (`/static/`、`/ls/`、`/font/` etc.)
