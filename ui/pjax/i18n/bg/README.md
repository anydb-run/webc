# Меко прехвърляне на SSG страници без презареждане и жизнен цикъл на изолираните области

Прогресивно разширяван PJAX механизъм на база `ui/link` и Fetch + DOMParser (само за уеб): автоматично извлича целевия HTML от същия домейн, синхронизира стиловете на заглавката и скриптовете на модули при необходимост, демонтира старата изолирана област и монтира новата.

## Примери за употреба

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Експортирани интерфейси и константи за конфигурация

- `pjaxInit(conf_li)`: приема конфигурация във формат `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) и връща `[go, unmount]`
- `pjaxHook(key, mountFn)`: регистрира по начин, устойчив на многократни извиквания, обратното повикване за монтиране на изолирана област между множество входни Bundle файлове: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: програмно задейства прехвърляне в рамките на сайта без презареждане
