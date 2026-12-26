# Stöðvun tengla án endurnýjunar á vefnum og opnun ytri tengla í nýjum glugga

Hreint JS-verkfæri fyrir vafra sem flokkar tengla og stjórnar smellum. Tenglar í HTML frá sama upprunastað eru yfirleiddir af leiðavaliðinu en ytri tenglar opnast sjálfkrafa í nýjum glugga (aðeins á vef).

## Aðalatriði við uppsetningu

Þegar fleiri hreyfanlegir tenglar eru í behjarinu skal aðeins binda `linkBind(root, onNav)` einu sinni. `onNav` tekur við markslóð, hvort um sömu síðu sé að ræða, anker og upprunalegan tengli. Það þarf ekki að binda aftur á síðum sem [leiðavalið](https://webc.site/zh/ui/router) hefur þegar tekið yfir. Þegar behjarinu er aflýst skal keyra afbindifallið sem fæst aftur.

## Notkunardæmi

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Úttaksviðmót

- `selfLink(a, e, skip_li?, local?)`: Kemur í veg fyrir sjálfgefna stökkun tengla í HTML frá sama upprunastað og skilar `[url, same_doc, hash]` (ytri tenglum er sjálfkrafa bætt við `target="_blank"` og `rel="noopener noreferrer"` og `null` er skilað)
- `linkBind(root, onNav, skip_li?, local?)`: Umboðar `click`-atburð á behjarinu. Undirritun afturkallsins er `(url, same_doc, hash, link)` og fallið skilar aflýsingarfalli
- `DEFAULT_SKIP_LI`: Listi yfir fyrirfram viðmið fyrir kyrrstæðar auðlindir sem sleppt er yfir (eins og `/static/`, `/ls/`, `/font/` o.s.frv.)
- `local` er `false` sem staðlað. Þegar staðbundnar skrár eru forskoðaðar má senda `true` til að stöðva tengla á rótarslóð og ankeri með sömu samskiptareglunni.
