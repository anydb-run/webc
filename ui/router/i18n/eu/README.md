# Array hutseko protokoloan oinarritutako bezero-aldeko JSON bideratzaile inkrementala

Jatorri bereko webguneko estekak blokeatzen ditu, array hutseko datuak kargatuz orrialdeen arteko trukea berrikarga gabe egiten du; aldi bereko bertan behera uztea, memoria-zekadura, igurtzear aurrekargatzea, irristatze-posizioa gogoratzea, 404-en tokian bertan orrialdea aldatzea eta kargatze-progresioko atxikitze-puntuak onartzen ditu.

## Erabilera-adibidea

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

## Parametroak eta esportazioak

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: bideratzailea hasi eta `[go, curState, cacheClear, unmount]` itzultzen du
- Konfigurazio aukerakoak: `main` (ontzi nagusia edo hautatzailea, lehenetsita `main.SiteMain`), `skip_li` (prefijoak saltzeko), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Egoera-kodeak: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Bideratze-tuplen indizeak: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Itzulitako tuplen indizeak: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
