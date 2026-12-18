# Klijentski JSON inkrementalni rutera zasnovan na protokolu čistih nizova

Interceptuje linkove unutar iste domene i omogućava prebacivanje stranica bez osvežavanja učitavanjem podataka u obliku čistih nizova. Podržava istovremeno otkazivanje, memorijski keš, unapred učitavanje pri navođenju, pamćenje položaja skrolovanja, zamenu na licu mesta pri grešci 404 i hookove za praćenje napretka učitavanja.

## Primer upotrebe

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

## Parametri i izvozi

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicijalizuje rutera i vraća `[go, curState, cacheClear, unmount]`
- Opciona podešavanja: `main` (glavni kontejner ili selektor, podrazumevano `main.SiteMain`), `skip_li` (izostavlja prefiks), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Šifre stanja: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indeksi elemenata rute: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indeksi elemenata povratne vrednosti: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
