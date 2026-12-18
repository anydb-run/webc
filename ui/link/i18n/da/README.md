# Interceptering uden sideopdatering på sitet og åbning af eksterne links i nyt vindue

Et rent JS-værktøj til browseren, der klassificerer links og intercepterer klik. Links til HTML-filer på samme domæne overtages af routing eller PJAX uden sideopdatering, mens eksterne links automatisk åbnes i et nyt vindue (kun gældende for web).

## Brugseksempel

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Eksporterede grænseflader

- `selfLink(a, e, skip_li)`: Forhindrer standardnavigation for links til HTML-filer på samme domæne og returnerer `[url, same_doc, hash]` (eksterne links får automatisk `target="_blank"` og `rel="noopener noreferrer"` tilføjet, og returnerer `null`)
- `linkBind(root, onNav, skip_li)`: Proxyer `click`-hændelser i en beholder. Callback-signaturen er `(url, same_doc, hash, link)`, og funktionen returnerer en afinstallationsfunktion
- `DEFAULT_SKIP_LI`: Liste over præfikser for statiske ressourcer, der som standard springes over (`/static/`, `/ls/`, `/font/` osv.)
