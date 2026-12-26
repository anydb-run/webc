# Interceptering uden sideopdatering på sitet og åbning af eksterne links i nyt vindue

Et rent JS-værktøj til kategorisering af links og klikinterception til browseren. Links i HTML fra samme domæne overtages af routeren, mens eksterne links automatisk åbnes i et nyt vindue (gælder kun for web).

## Integrationspunkter

Når der er flere dynamiske links i en beholder, bindes `linkBind(root, onNav)` kun én gang. `onNav` modtager måladressen, om det er samme side, ankeret og det oprindelige link. Sider, der allerede overtages af [routeren](https://webc.site/zh/ui/router), behøver ikke bindes igen. Udfør den returnerede unbind-funktion, når beholderen afinstalleres.

## Brugseksempel

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksporterede grænseflader

- `selfLink(a, e, skip_li?, local?)`: Forhindrer standardnavigation for links i HTML fra samme domæne og returnerer `[url, same_doc, hash]` (eksterne links suppleres automatisk med `target="_blank"` og `rel="noopener noreferrer"` og returnerer `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Proxyer `click`-hændelser på beholderen. Callback-signaturen er `(url, same_doc, hash, link)`, og funktionen returnerer en afinstallationsfunktion
- `DEFAULT_SKIP_LI`: Liste over præfikser for statiske ressourcer, der som standard springes over (`/static/`, `/ls/`, `/font/` osv.)
- `local` er som standard `false`. Ved forhåndsvisning af lokale filer kan `true` angives for at blokere links til roden og ankerlinks med samme protokol.
