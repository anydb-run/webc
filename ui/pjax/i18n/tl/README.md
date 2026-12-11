# Zero-refresh na SSG page soft navigation at island lifecycle

Isang progressive-enhancement na PJAX engine batay sa `ui/link` at Fetch + DOMParser (Web-only): awtomatikong kinukuha ang same-origin na target HTML, sinusabay ang header styles at on-demand na module scripts, ina-unmount ang lumang page island at ini-mount ang bagong page island.

## Mga halimbawa ng paggamit

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Mga exported interface at configuration constant

- `pjaxInit(conf_li)`: tumatanggap ng configuration sa format na `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), at nagbabalik ng `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotent na pagpaparehistro ng page island mount callback `mountFn(main, url, path, hash) => unmount` sa iba't ibang entry Bundle
- `pjaxGo(url)`: programatikong nagti-trigger ng walang-refresh na in-site navigation
