# Intersepsjon uten sideoppdatering på nettstedet og åpning av eksterne lenker i nytt vindu

Et rene JS-verktøy for nettlesersiden som kategoriserer lenker og intercepterer klikk. HTML-lenker fra samme opphav overtas av ruteren, mens eksterne lenker automatisk åpnes i et nytt vindu (gjelder bare for web).

## Integrasjonspunkter

Når beholderen inneholder flere dynamiske lenker, bindes `linkBind(root, onNav)` bare én gang. `onNav` mottar måladressen, om det er samme side, ankeret og den opprinnelige lenken. Sider som allerede er overtatt av [ruteren](https://webc.site/zh/ui/router), trenger ikke å bindes på nytt. Når beholderen demonteres, kjøres den returnerte avbindingsfunksjonen.

## Brukseksempel

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksporteringsgrensesnitt

- `selfLink(a, e, skip_li?, local?)`: For HTML-lenker fra samme opphav hindres standardnavigering og `[url, same_doc, hash]` returneres (eksterne lenker får automatisk `target="_blank"` og `rel="noopener noreferrer"` tilføyd og returnerer `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Prokser `click`-hendelsen på beholderen, tilbakemeldingssignaturen er `(url, same_doc, hash, link)`, returnerer en demonteringsfunksjon
- `DEFAULT_SKIP_LI`: Liste over prefikser for statiske ressurser som standard utelates (`/static/`, `/ls/`, `/font/` osv.)
- `local` er som standard `false`. Ved forhåndsvisning av lokale filer kan du sende `true` for å blokkere rotstier og ankerlenker med samme protokoll.
