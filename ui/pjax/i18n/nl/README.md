# Zonneverversende SSG-pagina's: soft navigatie en eiland-levenscyclus

Een progressieve-verbetering PJAX-engine gebaseerd op `ui/link` en Fetch + DOMParser (alleen voor web): haalt automatisch de HTML van het doel binnen binnen dezelfde oorsprong, synchroniseert de headerstijlen en modulescripts op aanvraag, ontkoppelt de oude pagina-eilanden en koppel de nieuwe pagina-eilanden.

## Gebruiksvoorbeelden

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exporteerde interfaces en configuratieconstanten

- `pjaxInit(conf_li)`: neemt een configuratie aan in de vorm `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) en geeft `[go, unmount]` terug
- `pjaxHook(key, mountFn)`: registreert idempotent een mount-callback voor pagina-eilanden over meerdere entry-Bundles: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: triggert programmatisch een interne, niet-verversende navigatie
