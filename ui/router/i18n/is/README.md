# JSON-aukningaleiðari fyrir viðskiptavin byggður á hreinu fylkjaferli

Greinir tengla innan sömu upprunavefsíðu, gerir síðuskipti án endurnýjunar með því að hlaða inn hreinu fylkigögnum. Styður samhliða afbókun, minnispottun, forskynjun við yfirferð, varðveisling rúllustöðu, skipti á staðnum við 404-villu og tengihluti fyrir hleðslufarþraut.

## Notkunardæmi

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

## Stikar og úttak

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Stillar leiðarann og skilar `[go, curState, cacheClear, unmount]`
- Valfrjálsar stillingar: `main` (aðalgeta eða veldari, sjálfgefið `main.SiteMain`), `skip_li` (sleppir forskeyti), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Stöðukóðar: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Vísar í leiðaratriði: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Vísar í skilaatriði: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
