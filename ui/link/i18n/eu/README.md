# Gune barruko berrkargarik gabeko blokeoa eta kanpoko estekak leiho berrian irekitzea

Nabigatzailearentzako JS hutseko esteken sailkapen- eta klik-blokeo-tresna; domeinu bereko HTML estekak bideratzaileak edo PJAXek berrkargarik gabe kudeatzen dituzte, eta kanpoko estekak automatikoki leiho berrian irekitzen dira (Web aldean soilik).

## Erabilera-adibideak

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Esportatutako interfazeak

- `selfLink(a, e, skip_li)`: domeinu bereko HTML estekak lehenetsitako bideratzea blokeatu eta `[url, same_doc, hash]` itzultzen du (kanpoko estekentzat, automatikoki `target="_blank"` eta `rel="noopener noreferrer"` gehitu eta `null` itzultzen du)
- `linkBind(root, onNav, skip_li)`: edukiontzian `click` gertaeren proxi bat ezartzen du; itzulketaren sinatura `(url, same_doc, hash, link)` da, eta desinstalazio-funtzio bat itzultzen du
- `DEFAULT_SKIP_LI`: lehenespenetan saltatzen diren baliabide estatikoen aurrizkien zerrenda (`/static/`, `/ls/`, `/font/`, etab.)
