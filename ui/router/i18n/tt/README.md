# Саф массив протоколы нигезендә эшләүче клиент JSON инкременталь маршрутизаторы

Бер домендагы сайт эчке сылтамаларын тоткарлый, саф массив мәгълүматларын йөкләү аша яңартусыз бит алыштыруны тәэмин итә; параллель операцияларны батыруны, хәтер кэшын, күрсәткеч өстендә алдан йөкләүне, скролл урынын саклауны, 404 халәтендә шул ук урында алыштыруны һәм йөкләү барышы хукларын хуплый.

## Куллану мисалы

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

## Параметрлар һәм экспортлар

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: маршрутизаторны башлый һәм `[go, curState, cacheClear, unmount]` кайтара
- Ихтиярый көйләүләр: `main` (төп контейнер яки селектор, стандарт буларак `main.SiteMain`), `skip_li` (префиксны үткәреп җибәрү), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Халәт кодлары: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Маршрут кортежы индекслары: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Кайтарылган кортеж индекслары: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
