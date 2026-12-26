# Blokkering utan sideoppdatering for interne lenkjer og opning av eksterne lenkjer i nytt vindauge

Eit rein JS-verktøy for nettlesaren som kategoriserer lenkjer og blokkerer klikk. Lenkjer med same opphav (HTML) blir overtekne av rutinga, medan eksterne lenkjer automatisk opnar i eit nytt vindauge (gjeld berre for nett).

## Viktige punkt ved integrering

Når det finst fleire dynamiske lenkjer i behaldaren, bind du berre `linkBind(root, onNav)` éin gong. `onNav` tek imot måladressa, om det er same side, ankeret og den opphavlege lenkja. Sider som allereie er overtekne av [rutinga](https://webc.site/zh/ui/router), treng ikkje bindast på nytt. Når behaldaren avmonterast, køyrer du den returnerte avbindingsfunksjonen.

## Døme på bruk

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksporterte grensesnitt

- `selfLink(a, e, skip_li?, local?)`: Hindrar standardhending for lenkjer med same opphav (HTML) og returnerer `[url, same_doc, hash]` (eksterne lenkjer får automatisk `target="_blank"` og `rel="noopener noreferrer"` og returnerer `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Proksierer `click`-hendingar på behaldaren. Tilbakemeldingssignaturen er `(url, same_doc, hash, link)`, og funksjonen returnerer ein rydnadsfunksjon.
- `DEFAULT_SKIP_LI`: Standardliste over prefiks for statiske ressursar som hoppast over (`/static/`, `/ls/`, `/font/` m.fl.)
- `local` er standard `false`. Når du førehandsviser lokale filer, kan du sende `true` for å blokkere lenkjer til rotstien og anker med same protokoll.
