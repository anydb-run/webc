# Nulles jaunināšanas SSG lapas mīkstā pāreja un salu dzīvescikls

Uz `ui/link` un Fetch + DOMParser balstīts progresīvi uzlabojams PJAX dzinējs (der tikai tīmekļa platformā): automātiski izgūst tā paša domēna mērķa HTML, sinhronizē virsraksta stilus un moduļu skriptus pēc nepieciešamības, atvieno vecās lapas salu un pievieno jaunās lapas salu.

## Lietošanas piemēri

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksportējamās saskarnes un konfigurācijas konstantes

- `pjaxInit(conf_li)`: pieņem konfigurāciju formātā `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) un atgriež `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempoti reģistrē lapas salas pievienošanas atgriezenisko saiti `mountFn(main, url, path, hash) => unmount` vairākos ieejas Bundle
- `pjaxGo(url)`: programmatiski izraisa tīmekļa vietnes iekšējā pāreju bez jaunināšanas
