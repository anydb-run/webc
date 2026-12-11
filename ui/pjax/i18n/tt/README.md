# Яңартусыз SSG битләрендә йомшак күчеш һәм аерым тормыш циклы

`ui/link` һәм Fetch + DOMParser нигезендәге прогрессив киңәйтелгән PJAX движогы (бары тик Web өчен): бер үк домендагы максат HTML-файлын автоматик йөкләп ала, баш өлешендәге стильләрне һәм ихтыяҗ буенча модуль скриптларын синхронлаштыра, иске бит аерымлыгын тарката һәм яңа бит аерымлыгын урнаштыра.

## Куллану мисалы

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Экспорт интерфейслары һәм көйләү константалары

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` форматында көйләүләрне тапшыра (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` кайтара
- `pjaxHook(key, mountFn)`: берничә керү нокталы Bundleлар аша бит аерымлыгын урнаштыру `mountFn(main, url, path, hash) => unmount` коллбэген иделоталь рәвештә теркәү
- `pjaxGo(url)`: сайт эчендә яңартусыз күчешне программалы рәвештә башлап җибәрә
