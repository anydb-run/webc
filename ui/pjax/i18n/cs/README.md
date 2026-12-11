# Měkké přesměrování SSG stránek bez obnovení a životní cyklus ostrovů

Progresivně vylepšený PJAX engine založený na `ui/link` a Fetch + DOMParser (funguje pouze na webu): automaticky načte HTML cíle ze stejného zdroje, synchronizuje styly hlavičky a skripty modulů podle potřeby, odinstaluje starý ostrov stránky a namontuje nový.

## Příklady použití

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exportované rozhraní a konfigurační konstanty

- `pjaxInit(conf_li)`: přijme konfiguraci ve tvaru `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) a vrátí `[go, unmount]`
- `pjaxHook(key, mountFn)`: napříč více vstupními Bundly idempotentně registruje zpětné volání pro montáž ostrova stránky `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: programově spustí přesměrování v rámci webu bez obnovení stránky
