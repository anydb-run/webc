# Mäkká navigácia SSG stránok bez obnovenia a životný cyklus ostrovov

PJAX engine s progresívnym vylepšovaním, postavený na `ui/link` a Fetch + DOMParser (iba pre web): automaticky sťahuje HTML cieľa s rovnakým pôvodom, synchronizuje štýly hlavičky a modulové skripty podľa potreby, odmontuje ostrovy starej stránky a namontuje ostrovy novej stránky.

## Príklad použitia

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Exportované rozhrania a konfiguračné konštanty

- `pjaxInit(conf_li)`: prijíma konfiguráciu vo formáte `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) a vracia `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotentne registruje spätné volanie `mountFn(main, url, path, hash) => unmount` pre montáž ostrovov stránky naprieč bundlemi s viacerými vstupmi
- `pjaxGo(url)`: programovo spustí navigáciu v rámci webu bez obnovenia stránky
