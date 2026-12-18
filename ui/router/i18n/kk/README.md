# Таза массив протоколы негізіндегі клиенттік JSON инкременттік маршрутизатор

Бір домендегі сайт ішіндегі сілтемелерді бөгейді, таза массив деректерін жүктеу арқылы жаңартусыз бет ауыстыруды іске асырады; параллель тоқтату, жад кэшілеуі, үстінен өткенде алдын ала жүктеу, орындау позициясын сақтау, 404 қатесінде орын ауыстырмай ауысу және жүктеу прогрессінің хуктарын қолдайды.

## Қолдану мысалы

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

## Параметрлер және экспорт

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：маршрутизаторды бастапқы күйге келтіріп, `[go, curState, cacheClear, unmount]` қайтарады
- Қосымша баптаулар: `main`（негізгі контейнер немесе селектор, әдепкі бойынша `main.SiteMain`）、`skip_li`（алғышартты елемеу）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Күй кодтары: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Маршрут кортежінің индексі: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Қайтарылған кортеждің индексі: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
