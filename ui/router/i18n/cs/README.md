# Klientský inkrementální router JSON založený na protokolu čistého pole

Zachycuje odkazy na stejnou doménu a umožňuje přepínání mezi stránkami bez obnovení načtením dat v čistém poli. Podporuje souběžné zrušení, mezipaměť v paměti, přednačítání při najetí, zapamatování polohy posuvu, přepnutí na místě při chybě 404 a háčky pro sledování průběhu načítání.

## Příklad použití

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

## Parametry a exporty

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializuje router a vrací `[go, curState, cacheClear, unmount]`
- Volitelná nastavení: `main` (hlavní kontejner nebo selektor, výchozí `main.SiteMain`), `skip_li` (přeskočit předponu), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Kódy stavu: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indexy tupleu směrování: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indexy návratového tupleu: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
