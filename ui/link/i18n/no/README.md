# Intersepsjon uten sideoppdatering på nettstedet og åpning av eksterne lenker i nytt vindu

Et ren JS-verktøy for nettleseren for klassifisering av lenker og intersepsjon av klikk. HTML-lenker med samme opphav overtas uten sideoppdatering av routing eller PJAX, mens eksterne lenker automatisk åpnes i et nytt vindu (gjelder bare for nett).

## Brukseksempel

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksporteringsgrensesnitt

- `selfLink(a, e, skip_li)`: Hindrer standardoverslag for HTML-lenker med samme opphav og returnerer `[url, same_doc, hash]` (eksterne lenker får automatisk `target="_blank"` og `rel="noopener noreferrer"` og returnerer `null`)
- `linkBind(root, onNav, skip_li)`: Proxyer `click`-hendelser i en beholder. Callback-signaturen er `(url, same_doc, hash, link)`, og returnerer en avinstallasjonsfunksjon
- `DEFAULT_SKIP_LI`: Liste over prefikser for statiske ressurser som standard utelates (`/static/`, `/ls/`, `/font/` osv.)
