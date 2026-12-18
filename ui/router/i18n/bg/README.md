# JSON инкрементален маршрутизатор за клиент, базиран на протокол с чисти масиви

Прехваща връзките в рамките на един и същ домейн и осъществява превключване между страници без презареждане чрез зареждане на данни като чисти масиви. Поддържа едновременно отменяне, паметен кеш, предварително зареждане при задържане на курсора, запазване на позицията при превъртане, превключване на място при грешка 404 и хук за напредъка на зареждането.

## Пример за употреба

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

## Параметри и експортирани елементи

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Инициализира маршрутизатора и връща `[go, curState, cacheClear, unmount]`
- Опционални конфигурации: `main` (основният контейнер или селектор, по подразбиране `main.SiteMain`), `skip_li` (препуска префикса), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Кодове на състоянието: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Индекси на кортежа за маршрутизация: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Индекси на кортежа за връщане: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
