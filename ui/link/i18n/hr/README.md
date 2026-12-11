# Zaustavljanje osvežavanja unutar stranice i otvaranje vanjskih poveznica u novom prozoru

Alat za preglednike, napisan isključivo u JS-u, za kategorizaciju poveznica i zaustavljanje klikova. Poveznice unutar iste domene preuzima rutiranje ili PJAX radi navigacije bez osvežavanja, a vanjske poveznice automatski se otvaraju u novom prozoru (samo za web).

## Primjer upotrebe

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Izvozna sučelja

- `selfLink(a, e, skip_li)`: Zaustavlja standardno preusmjeravanje poveznica unutar iste domene i vraća `[url, same_doc, hash]` (za vanjske poveznice automatski dodaje `target="_blank"` i `rel="noopener noreferrer"` te vraća `null`)
- `linkBind(root, onNav, skip_li)`: Proslijeđuje događaj `click` unutar zadanog kontejnera; potpis povratne funkcije je `(url, same_doc, hash, link)`, a vraća funkciju za odjavu
- `DEFAULT_SKIP_LI`: Popis prefiksa statičkih resursa koji se prema zadanom preskaču (`/static/`, `/ls/`, `/font/` itd.)
