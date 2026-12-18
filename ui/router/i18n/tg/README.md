# Роутери инкрементии JSON-и клинӣ дар асоси протоколи софии массивӣ

Пайвандҳои дохилии ҳамон асосро мебаррад, бо боркунии додаҳои софии массивӣ гузариши саҳифа бе навсозиро амалӣ мекунад; бекоркунии ҳамзамон, кэши хотира, пешборкунии ҳангоми ҳовер, ёдбуди мавқеи скролл, ивазкунии 404 дар ҷой ва ҳукмҳои пешрафти боркунӣ дастгирӣ мешаванд.

## Мисоли истифода

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Параметрҳо ва баромадҳо

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: роутерро ибтидоӣ карда, `[go, curState, cacheClear, unmount]`-ро бармегардонад
- Танзимоти ихтиёрӣ: `main` (контейнери асосӣ ё интихобкунанда, пешфарз `main.SiteMain`), `skip_li` (префикси дурнамоиш), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Кодҳои ҳолат: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Индекси кортети роутинг: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Индекси кортети баргашта: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
