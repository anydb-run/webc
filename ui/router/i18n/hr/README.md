# Klientski JSON-incrementalni usmjerivač temeljen na protokolu čistih nizova

Preusmjerava poveznice unutar iste domene i omogućuje prebacivanje stranica bez osvježavanja učitavanjem podataka u obliku čistih nizova. Podržava istodobno otkazivanje, predmemoriranje u memoriji, unaprijedno učitavanje pri navođenju, pamćenje položaja pri pomicanju, prebacivanje na mjestu za 404 te čučnjeve za praćenje napretka učitavanja.

## Primjer uporabe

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

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicijalizira usmjerivač i vraća `[go, curState, cacheClear, unmount]`
- Opcionalne postavke: `main` (glavni kontejner ili selektor, zadan je `main.SiteMain`), `skip_li` (preskače prefiks), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Šifre stanja: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indeksi n-torka usmjeravanja: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indeksi povratnog n-torka: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
