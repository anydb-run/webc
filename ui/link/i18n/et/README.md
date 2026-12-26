# Saitisisese värskendamata blokeerimine ja väliste linkide avamine uues aknas

Brauseripõhine puhtalt JS-i linkide klassifitseerimise ja klõpsusündmuste blokeerimise tööriist. Sama päritolu HTML-linkid antakse üle ruuterile, välised lingid seatakse automaatselt uues aknas avamiseks (kehtib ainult veebi jaoks).

## Ühendamise põhipunktid

Kui konteineris on mitu dünaamilist linki, sidu `linkBind(root, onNav)` ainult üks kord. `onNav` parameetriteks on siht-URL, sama leht või mitte, ankur ja originaalne link. Lehtedel, mida on juba üle võtnud [ruuter](https://webc.site/zh/ui/router), pole sidumist vaja korrata. Konteineri eemaldamisel käivitage tagastatud sidumise tühistamise funktsioon.

## Kasutusnäide

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksporditavad liidesed

- `selfLink(a, e, skip_li?, local?)`: sama päritolu HTML-linkide korral blokeeritakse vaikimisi ümbersuunamine ja tagastatakse `[url, same_doc, hash]` (välised lingid täiendatakse automaatselt `target="_blank"` ja `rel="noopener noreferrer"` ning tagastatakse `null`)
- `linkBind(root, onNav, skip_li?, local?)`: vahendab konteineris `click`-sündmust, tagasiside allkiri on `(url, same_doc, hash, link)`, tagastatakse eemaldamise funktsioon
- `DEFAULT_SKIP_LI`: vaikimisi loend staatiliste ressursside eesliidetest, mida vahele jäetakse (`/static/`, `/ls/`, `/font/` jne)
- `local` on vaikimisi `false`. Kohalike failide eelvaatlemisel võimaldab `true` väärtuse edastamine blokeerida sama protokolli juurteed ja ankurilinke.
