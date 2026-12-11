# Меко префрлање на SSG-страници без освежување и животен циклус на изолирани страници

Прогресивно подобрен PJAX-мотор заснован врз `ui/link` и Fetch + DOMParser (важи само за веб-верзијата): автоматски го презема HTML-содржината на целната страница од истиот домейн, синхронизира ги стиловите од заглавјето и скриптите на модулите по потреба, ја деинсталира старата изолирана страница и ја монтира новата.

## Примери за употреба

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Изворни интерфејси и константи за конфигурација

- `pjaxInit(conf_li)`: прима конфигурација во формат `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) и враќа `[go, unmount]`
- `pjaxHook(key, mountFn)`: идентична регистрација низ повеќе влезни Bundle-фајлови на повратен повик за монтирање изолирана страница `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: програмациски предизвикува префрлање без освежување во рамките на сајтот
