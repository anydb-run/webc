# Interceptering utan uppdatering för inra länkar och öppnande av externa länkar i nytt fönster

Ett renodlat JS-verktyg för webbläsaren som kategoriserar länkar och blockerar klick. Länkar till HTML-sidor på samma domän hanteras av routern, medan externa länkar automatiskt öppnas i ett nytt fönster (endast för webb).

## Viktiga punkter för integration

När behållaren innehåller flera dynamiska länkar bindes `linkBind(root, onNav)` endast en gång. `onNav` tar emot måladress, om det är samma sida, ankaret och den ursprungliga länken. Sidor som redan hanteras av [routern](https://webc.site/zh/ui/router) behöver inte bindas igen. När behållaren avmonteras, anropas den returnerade avbindningsfunktionen.

## Användningsexempel

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Exporterade gränssnitt

- `selfLink(a, e, skip_li?, local?)`: För länkar till HTML-sidor på samma domän förhindras standardnavigation och `[url, same_doc, hash]` returneras (externa länkar får automatiskt `target="_blank"` och `rel="noopener noreferrer"` tillagt och `null` returneras)
- `linkBind(root, onNav, skip_li?, local?)`: Proxyar `click`-händelser på behållaren. Callbackens signatur är `(url, same_doc, hash, link)` och funktionen returnerar en avmonteringsfunktion
- `DEFAULT_SKIP_LI`: Standardlista över prefix för statiska resurser som hoppas över (t.ex. `/static/`, `/ls/`, `/font/` m.fl.)
- `local` är `false` som standard. Skicka `true` vid förhandsvisning av lokala filer för att blockera länkar till rotvägen och ankare med samma protokoll.
