# Nulinio atnaujinimo SSG puslapių minksti navigacija ir salų gyvenimo ciklas

Progresyvaus patobulinimo PJAX variklis, grindžiamas `ui/link` ir Fetch + DOMParser (tik žiniatinklio aplinkai): automatiškai atsisiunčia to paties domeno tikslinį HTML, sinchronizuoja antraščių stilius ir modulinius skriptus pagal poreikį, pašalina seną puslapio salą ir prijungia naują puslapio salą.

## Naudojimo pavyzdžiai

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksportuojamos sąsajos ir konfigūracijos konstantos

- `pjaxInit(conf_li)`: perduoda konfigūraciją pagal `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) ir grąžina `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotentiškai registruoja puslapio salos prijungimo grąžinamąjį `mountFn(main, url, path, hash) => unmount` keliuose įėjimo taškų paketuose
- `pjaxGo(url)`: programiškai suaktyvina svetainės vidinį persiuntimą be atnaujinimo
