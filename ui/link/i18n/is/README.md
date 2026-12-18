# Stöðvun tengla án endurnýjunar á vefnum og opnun ytri tengla í nýjum glugga

Rennt JS-verkfæri fyrir vafrana til flokkunar tengla og stöðvunar smellita. HTML-tenglar á sömu uppruna eru yfirteknir án endurnýjunar með beinlínisvörpun eða PJAX, en ytri tenglar opnast sjálfkrafa í nýjum glugga (aðeins fyrir vef).

## Notkunardæmi

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Úttaksviðmót

- `selfLink(a, e, skip_li)`: Hindrar sjálfgefna stökkun HTML-tengla á sömu uppruna og skilar `[url, same_doc, hash]` (ytri tenglar fá sjálfkrafa `target="_blank"` og `rel="noopener noreferrer"` og skila `null`)
- `linkBind(root, onNav, skip_li)`: Umboðar `click`-atburð í rétthöfundi, form afturkalls er `(url, same_doc, hash, link)`, skilar fjarlægslufalli
- `DEFAULT_SKIP_LI`: Listi yfir fyrirfram viðmið fyrir kyrrstæðar auðlindir sem sleppt er yfir (eins og `/static/`, `/ls/`, `/font/` o.s.frv.)
