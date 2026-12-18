# Klientowy router inkrementalny JSON oparty na protokole czystych tablic

Przechwytuje linki wewnętrzne z tej samej domeny, umożliwiając przełączanie stron bez odświeżania poprzez ładowanie danych w formie czystych tablic. Obsługuje jednoczesne anulowanie, pamięć podręczną w pamięci RAM, wstępne pobieranie przy najechaniu, zapamiętywanie pozycji przewijania, przełączanie w miejscu w przypadku błędu 404 oraz hooki postępu ładowania.

## Przykład użycia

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

## Parametry i eksporty

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicjalizuje router i zwraca `[go, curState, cacheClear, unmount]`
- Dostępne opcje konfiguracji: `main` (główny kontener lub selektor, domyślnie `main.SiteMain`), `skip_li` (pomijany prefiks), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Kody stanu: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indeksy krotki routingu: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indeksy krotki zwracanej: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
