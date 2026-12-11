# Мяккае пераключэнне старонак SSG без абнаўлення і жыццёвы цыкл востраўкоў

Паступова пашыраны PJAX-рухавік на аснове `ui/link` і Fetch + DOMParser (толькі для вэб-версіі): аўтаматычна атрымлівае HTML-старонку з таго ж дамена, сінхранізуе стылі загалоўка і модульныя сцэнарыі паводле запатрабавання, размонціруе стары востраўка старонкі і манціруе новы.

## Прыклад выкарыстання

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Экспартаваныя інтэрфейсы і канстанты канфігурацыі

- `pjaxInit(conf_li)`: прымае канфігурацыю ў выглядзе `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) і вяртае `[go, unmount]`
- `pjaxHook(key, mountFn)`: ідэмпатэнтная рэгістрацыя зваротнага выкліку манціравання востраўка старонкі паміж некалькімі ўваходнымі Bundle: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: праграмна запускае пераключэнне паміж старонкамі сайта без абнаўлення
