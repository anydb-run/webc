# Zachytávanie prechádzania bez obnovenia stránky v rámci lokality a otváranie externých odkazov v novom okne

Čisto JS nástroj pre prehliadače na klasifikáciu odkazov a zachytávanie kliknutí; HTML odkazy s rovnakým pôvodom preberá router alebo PJAX bez obnovenia stránky, externé odkazy sa automaticky nastavia na otvorenie v novom okne (platí len pre web).

## Príklad použitia

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exportované rozhrania

- `selfLink(a, e, skip_li)`: HTML odkaz s rovnakým pôvodom zablokuje predvolené presmerovanie a vráti `[url, same_doc, hash]` (pri externom odkaze sa automaticky doplní `target="_blank"` a `rel="noopener noreferrer"` a vráti sa `null`)
- `linkBind(root, onNav, skip_li)`: Deleguje udalosť `click` na kontajneri, podpis spätného volania je `(url, same_doc, hash, link)`, vráti funkciu na odpojenie
- `DEFAULT_SKIP_LI`: Predvolený zoznam prefixov statických zdrojov, ktoré sa preskakujú (`/static/`, `/ls/`, `/font/` atď.)
