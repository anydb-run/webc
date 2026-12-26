# Interkaptado sen refreŝigo interne de la retejo kaj malfermo de eksteraj ligiloj en nova fenestro

Pura JavaScripta ilo por la retumila flanko, kiu klasigas ligilojn kaj interkaptas iliajn klakojn. HTML-ligilojn de la sama fonto transprenas la rutigilo; eksteraj ligiloj aŭtomate malfermiĝas en nova fenestro (nur por retaj medioj).

## Ĉefaj punktoj de integro

Kiam en la ujo troviĝas pluraj dinamaj ligiloj, ligu nur unufoje per `linkBind(root, onNav)`. `onNav` ricevas la celan adreson, indikon ĉu temas pri la sama paĝo, la ankron kaj la originan ligilon. Paĝoj, kiujn jam transprenis la [rutigilo](https://webc.site/zh/ui/router), ne bezonas plian ligadon. Kiam la ujo malinstalatas, plenumu la redonitan malkonektan funkcion.

## Ekzemploj de uzo

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Eksportitaj interfacoj

- `selfLink(a, e, skip_li?, local?)`: Por HTML-ligilo de la sama fonto, preventas la defaŭltan transiron kaj redonas `[url, same_doc, hash]` (por eksteraj ligiloj aŭtomate aldonas `target="_blank"` kaj `rel="noopener noreferrer"`, kaj redonas `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Proksias la eventon `click` en la ujo; la revenkrio estas `(url, same_doc, hash, link)`; redonas malkonektan funkcion
- `DEFAULT_SKIP_LI`: listo de defaŭltaj prefiksoj de statikaj rimedoj, kiuj estas preterlasataj (`/static/`, `/ls/`, `/font/` ktp.)
- `local` defaŭlte estas `false`. Kiam oni antaŭrigardas lokajn dosierojn, transdonu `true` por interkapti ligilojn al la radika vojo kaj ankroj de la sama protokolo.
