# Interceptering utan uppdatering för inra länkar och öppnande av externa länkar i nytt fönster

Ett renodlat JS-verktyg för webbläsaren som klassificerar länkar och blockerar klick. Länkar till HTML-sidor på samma domän hanteras utan uppdatering via routing eller PJAX, medan externa länkar automatiskt öppnas i ett nytt fönster (endast för webb).

## Användningsexempel

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Exporterade gränssnitt

- `selfLink(a, e, skip_li)`: Förhindrar standardomdirigering för länkar till HTML-sidor på samma domän och returnerar `[url, same_doc, hash]` (för externa länkar läggs `target="_blank"` och `rel="noopener noreferrer"` automatiskt till och `null` returneras)
- `linkBind(root, onNav, skip_li)`: Proxyar `click`-händelser i en behållare. Återkallningens signature är `(url, same_doc, hash, link)` och returnerar en avregistreringsfunktion
- `DEFAULT_SKIP_LI`: Standardlista över prefix för statiska resurser som hoppas över (t.ex. `/static/`, `/ls/`, `/font/` m.fl.)
