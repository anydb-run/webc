# Null-Reload-SSG: Seiten-Soft-Redirects und Insel-Lebenszyklus

PJAX-Engine mit progressiver Erweiterung auf Basis von `ui/link` und Fetch + DOMParser (nur für die Web-Plattform): Holt automatisch das HTML des Ziels mit gleicher Herkunft, synchronisiert Header-Stile sowie Module-Skripte bei Bedarf, deinstalliert die alte Seiteninsel und installiert die neue Seiteninsel.

## Anwendungsbeispiele

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exportierte Schnittstellen und Konfigurationskonstanten

- `pjaxInit(conf_li)`: Nimmt Konfigurationen im Format `[[PJAX_XXX, val], ...]` entgegen (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) und gibt `[go, unmount]` zurück
- `pjaxHook(key, mountFn)`: Idempotente Registrierung des Seiteninsel-Mount-Callbacks `mountFn(main, url, path, hash) => unmount` über mehrere Bundle-Einstiegspunkte
- `pjaxGo(url)`: Löst programmatisch einen seiteninternen Soft-Redirect ohne Neuladung aus
