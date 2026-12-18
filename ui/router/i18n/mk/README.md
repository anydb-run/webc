# Инкрементален JSON-рутер за клиент базиран на протокол со чисти низи

Ги пресретнува линковите од истата домена и преку вчитување податоци во форма на чисти низи овозможува премин меѓу страници без освежување. Поддржува истовремено откажување, мемориски кеш, еднапред вчитување при задржување на курсорот, зачувување на положбата при скролање, префрлање на место при грешка 404 и закачувања за напредокот на вчитувањето.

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

## Параметри и извозени вредности

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: го иницијализира рутерот и враќа `[go, curState, cacheClear, unmount]`
- Достапни опции за конфигурација: `main` (главниот контејнер или селектор, стандардно `main.SiteMain`), `skip_li` (прескокнување на префиксот), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Кодови на состојба: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Индекси на рутерскиот кортеж: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Индекси на враќаниот кортеж: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
