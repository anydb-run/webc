# Saitisisese värskendamata blokeerimine ja väliste linkide avamine uues aknas

Puhast JS-põhine brauseritööriist linkide klassifitseerimiseks ja klõpsude blokeerimiseks. Sama domeeni HTML-linkid võtab värskendamata režiimi alla marsruuter või PJAX, välistel linkidel seatakse automaatselt uue akna avamine (kehtib ainult veebiversiooni puhul).

## Kasutusnäide

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksporditavad liidesed

- `selfLink(a, e, skip_li)`: blokeerib sama domeeni HTML-linkide vaikimisi ümbersuunamise ja tagastab `[url, same_doc, hash]` (väliste linkide puhul lisab automaatselt `target="_blank"` ja `rel="noopener noreferrer"` ning tagastab `null`)
- `linkBind(root, onNav, skip_li)`: vahendab konteineris `click`-sündmusi; tagasiside allkiri on `(url, same_doc, hash, link)` ning funktsioon tagastab desinstallimise funktsiooni
- `DEFAULT_SKIP_LI`: vaikimisi loend staatiliste ressursside eesliidetest, mida vahele jäetakse (`/static/`, `/ls/`, `/font/` jne)
