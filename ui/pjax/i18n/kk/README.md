# Жаңартусыз SSG бетінің жұмсақ ауысуы мен оқшаудың өмір сүру циклі

`ui/link` және Fetch + DOMParser негізіндегі прогрессивті жетілдіру PJAX қозғалтқышы (тек Web нұсқасына арналған): бір домендегі мақсатты HTML-ді автоматты жүктеу, бас бөлім стилдері мен қажетті модульдік скрипттерді синхрондау, ескі бет оқшауын жайлау және жаңа бет оқшауын орнау.

## Қолдану мысалы

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Экспортталатын интерфейстер мен конфигурация тұрақтылары

- `pjaxInit(conf_li)`：`[[PJAX_XXX, val], ...]` форматымен конфигурацияны беру (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` қайтарады
- `pjaxHook(key, mountFn)`：бірнеше кіру нүктесі бар Bundle арасында бет оқшауын орнату колбэк-функциясын идемпотентті тіркеу `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`：бағдарламалық түрде сайт ішіндегі жаңартусыз ауысуды іске қосады
