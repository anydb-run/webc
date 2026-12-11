# Гузариши нарми саҳифаи SSG бе навсозӣ ва давраи ҳаёти ҷазираҳо

Муҳаррики PJAX бо такмили тадриҷӣ, асоснокшуда бар `ui/link` ва Fetch + DOMParser (танҳо барои Web): ба таври худкор HTML-и ҳадафро аз ҳамсоя мегирад, услубҳои сарлавҳаро ҳамзамон мекунад, скриптҳои модулиро тибқи талаб бор мекунад, ҷазираи саҳифаи кӯҳнаро хориҷ ва ҷазираи саҳифаи навро насб мекунад.

## Мисоли истифода

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Интерфейсҳои содиршаванда ва константаҳои конфигуратсия

- `pjaxInit(conf_li)`: конфигуратсияро бо шакли `[[PJAX_XXX, val], ...]` мегирад (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) ва `[go, unmount]`-ро бармегардонад
- `pjaxHook(key, mountFn)`: дар чанд нуқтаи воридшавии Bundle регистратсияи идемпотентии колбэки насби ҷазираи саҳифаро анҷом мекунад: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: ба таври барномасозӣ гузариши бе навсозиро дар дохили сомона меорад
