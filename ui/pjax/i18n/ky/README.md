# SSG баракчаларын жаңылоосуз жумшак өтүү жана аралдардын жашоо циклы

`ui/link` жана Fetch + DOMParser негизиндеги прогрессивдүү жакшыртуу ыкмасындагы PJAX кыймылдаткычы (Web версиясына гана ылайыктуу): бирдей булактагы максаттуу HTML'ди автоматтык түрдө тартат, баш бөлүгүндөгү стилдерди жана талап боюнча модулдук скрипттерди синхрондайт, эски баракчанын аралдарын ажыратып, жаңы баракчанын аралдарын орнотот.

## Колдонуу мисалдары

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Экспорттолуучу интерфейстер жана конфигурациялык туруктуулар

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` боюнча конфигурацияны киргизет (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` кайтарат
- `pjaxHook(key, mountFn)`: бир нече кирүү чекити бар Bundle'дардын арасында баракча аралдарын орнотуу кайтарым функциясын идемпотенттүү түрдө каттайт `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: сайт ичиндеги жаңылоосуз өтүүнү программалык жол менен иштетет
