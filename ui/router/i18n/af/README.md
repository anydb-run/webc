# Kliënt-gebaseerde JSON-incrementele router volgens die suiwer-array-protokol

Onderskep skakels binne dieselfde oorsprong en verwissel bladsye sonder vernuwing deur suiwer array-data te laai. Ondersteun gelyktydige kansellasie, geheuekas, vooraflaai by zweef, onthou van rolposisie, 404-omskakeling op die plek en laaivorderingshaakpunte.

## Gebruikvoorbeeld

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

## Parameters en uitvoere

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Initialiseer die router en gee `[go, curState, cacheClear, unmount]` terug
- Opsionele konfigurasies: `main` (hoofhouer of selektor, verstek `main.SiteMain`), `skip_li` (voorvoegsel oorslaan), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Statuskodes: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Router-tuple-indekse: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Teruggegee tuple-indekse: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
