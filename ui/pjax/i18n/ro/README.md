# Navigație soft pe pagini SSG fără reîncărcare și ciclul de viață al insulelor

Motor PJAX cu îmbunătățire progresivă, bazat pe `ui/link` și Fetch + DOMParser (doar pentru platforma Web): extrage automat HTML-ul țintă de pe același domeniu, sincronizează stilurile din antet și scripturile modulare la cerere, detașează insula paginii vechi și montează insula paginii noi.

## Exemple de utilizare

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Interfețe exportate și constante de configurare

- `pjaxInit(conf_li)`: primește configurația sub forma `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), returnează `[go, unmount]`
- `pjaxHook(key, mountFn)`: înregistrează în mod idempotent, pe mai multe puncte de intrare Bundle, apelul de montare al insulei paginii `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: declanșează programatic o navigare internă fără reîncărcare
