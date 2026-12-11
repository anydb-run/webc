# Меко прусмеравање SSG страница без освежавања и животни циклус изолованих

Заснован на `ui/link` и Fetch + DOMParser, механизам PJAX са прогресивним побољшањем (важи само за веб-крај): аутоматски преузима циљни HTML са истог домена, синхронизује стилове заглавља и скрипте модула по потреби, деинсталира стару изоловану страницу и монтира нову изоловану страницу.

## Примери употребе

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Извезени интерфејси и константе конфигурације

- `pjaxInit(conf_li)`: прима конфигурацију у облику `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) и враћа `[go, unmount]`
- `pjaxHook(key, mountFn)`: идентично региструје повратни позив за монтирање изоловане странице `mountFn(main, url, path, hash) => unmount` преко више улазних Bundle-ова
- `pjaxGo(url)`: програмски покреће прусмеравање без освежавања унутар сајта
