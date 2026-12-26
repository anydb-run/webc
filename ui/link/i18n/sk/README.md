# Zachytávanie prechádzania bez obnovenia stránky v rámci lokality a otváranie externých odkazov v novom okne

Nástroj na klasifikáciu odkazov a zachytávanie kliknutí v čistom JS, určený pre prehliadač. Odkazy HTML z rovnakého zdroja preberá router, externé odkazy sa automaticky otvárajú v novom okne (platí iba pre webovú verziu).

## Kľúčové body integrácie

Ak sa v kontajneri nachádza viacero dynamických odkazov, `linkBind(root, onNav)` sa naviaže iba raz. `onNav` prijíma cieľovú adresu, informáciu, či ide o rovnakú stránku, kotvu a pôvodný odkaz. Na stránkach, ktoré už prebral [router](https://webc.site/zh/ui/router), nie je potrebné naviazanie opakovať. Po odmontovaní kontajnera zavolajte vrátenú funkciu na odviazanie.

## Príklad použitia

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Exportované rozhrania

- `selfLink(a, e, skip_li?, local?)`: pri odkaze HTML z rovnakého zdroja zablokuje predvolené presmerovanie a vráti `[url, same_doc, hash]` (pri externom odkaze automaticky doplní `target="_blank"` a `rel="noopener noreferrer"` a vráti `null`)
- `linkBind(root, onNav, skip_li?, local?)`: preberá udalosť `click` v kontajneri, signatúra spätnej funkcie je `(url, same_doc, hash, link)`, vráti odviazaciu funkciu
- `DEFAULT_SKIP_LI`: Predvolený zoznam prefixov statických zdrojov, ktoré sa preskakujú (`/static/`, `/ls/`, `/font/` atď.)
- `local` má predvolene hodnotu `false`. Pri náhlade lokálnych súborov zadajte `true` na zachytenie odkazov na koreňovú cestu a kotvy s rovnakým protokolom.
