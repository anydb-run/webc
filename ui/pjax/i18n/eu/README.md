# Berrizkargarik gabeko SSG orrialdeen bideratze leuna eta irlaren bizitza-zikloa

`ui/link`-en eta Fetch + DOMParser-en oinarritutako hobekuntza progresiboko PJAX motorra (Web aldean soilik): berehala eskuratzen ditu jatorri bereko helburuko HTMLak, buruko estiloak eta beharren arabera moduluen eskuizkribuak sinkronizatzen ditu, orrialde zaharraren irla deskonektatzen du eta orrialde berriaren irla muntatzen du.

## Erabilera-adibidea

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Esportatutako interfazeak eta konfigurazio-konstanteak

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` formatuan konfigurazioa pasatzen du (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), eta `[go, unmount]` itzultzen du
- `pjaxHook(key, mountFn)`: sarrera anitzeko Bundle-tan orrialde-irlen muntaketa-ebokadura identikoki erregistratzen du: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: programatik berrizkargarik gabeko barruko bideratzea aktibatzen du
