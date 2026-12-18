# Таза массив протоколуна негизделген кардар JSON инкременттик маршрутизатору

Бир домендеги сайт ичиндеги шилтемелерди кармап, таза массив маалыматтарын жүктөө аркылуу бараканы жаңыртпай алмаштырууну камсыздайт; параллелдүү жок кылуу, эстуткуч кэшилеши, чалкалоодо алдын ала жүктөө, оролгон ордун эстеп калуу, 404 катасында ошол жерде алмашуу жана жүктөлүү прогрессинин хуктарын колдойт.

## Колдонуу мисалы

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

## Параметрлер жана экспорттор

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：маршрутизаторду баштап, `[go, curState, cacheClear, unmount]` массивин кайтарат
- Ыктыярдуу конфигурациялар: `main`（негизги контейнер же селектор, демейки `main.SiteMain`）、`skip_li`（префиксти өткөрүп жиберүү）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Статус коддору: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Маршрут кортежинин индекстери: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Кайтаруучу кортежинин индекстери: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
