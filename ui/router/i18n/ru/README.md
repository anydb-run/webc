# Клиентский JSON-инкрементный маршрутизатор на основе протокола чистых массивов

Перехватывает внутренние ссылки с того же домена и обеспечивает переключение страниц без перезагрузки за счёт загрузки данных в виде чистых массивов. Поддерживает отмену параллельных запросов, кэширование в памяти, предварительную загрузку при наведении, запоминание позиции прокрутки, замену контента на месте при 404 и хуки для отслеживания прогресса загрузки.

## Пример использования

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

## Параметры и экспортируемые функции

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：инициализирует маршрутизатор и возвращает `[go, curState, cacheClear, unmount]`
- Доступные параметры конфигурации: `main`（основной контейнер или селектор, по умолчанию `main.SiteMain`）、`skip_li`（пропуск префикса）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Коды состояния: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Индексы элементов кортежа маршрута: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Индексы элементов возвращаемого кортежа: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
