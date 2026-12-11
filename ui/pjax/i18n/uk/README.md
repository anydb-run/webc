# М'яке переходження SSG-сторінок без перезавантаження та життєвий цикл ізольованих середовищ

Покроково розширюваний PJAX-рушій на основі `ui/link` та Fetch + DOMParser (лише для веб-середовища): автоматично завантажує HTML цільової сторінки з тієї самої домени, синхронізує стилі заголовка та модульні скрипти за потреби, вивантажує старе ізольоване середовище сторінки та монтує нове.

## Приклади використання

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Експорт інтерфейсів і констант налаштування

- `pjaxInit(conf_li)`: приймає конфігурацію у форматі `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) і повертає `[go, unmount]`
- `pjaxHook(key, mountFn)`: ідемпотентно реєструє колбек монтування ізольованого середовища сторінки `mountFn(main, url, path, hash) => unmount` для кількох точок входу Bundle
- `pjaxGo(url)`: програмно запускає перехід усередині сайту без перезавантаження сторінки
