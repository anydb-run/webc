# Blokkering utan sideoppdatering for interne lenkjer og opning av eksterne lenkjer i nytt vindauge

Eit rein JS-verktøy for nettlesarsida som klassifiserer lenkjer og blokkerer klikk. HTML-lenkjer til same domene blir overlate til ruting eller PJAX utan sideoppdatering, medan eksterne lenkjer automatisk setjast opp til opning i nytt vindauge (berre for nettbruk).

## Døme på bruk

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksporterte grensesnitt

- `selfLink(a, e, skip_li)`: Blokkerer standard vidareføring for HTML-lenkjer til same domene og returnerer `[url, same_doc, hash]` (eksterne lenkjer får automatisk `target="_blank"` og `rel="noopener noreferrer"` og returnerer `null`)
- `linkBind(root, onNav, skip_li)`: Proxyar `click`-hendingar i ein behaldar. Tilbakekallet har signatur `(url, same_doc, hash, link)` og returnerer ein avregistreringsfunksjon
- `DEFAULT_SKIP_LI`: Standardliste over prefiks for statiske ressursar som hoppast over (`/static/`, `/ls/`, `/font/` m.fl.)
