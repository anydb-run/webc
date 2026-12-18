# Kliendipoole JSON-i inkrementaalne ruuter puhtalt massiivipõhise protokolli alusel

Tabab sama päritoluga saidisiseseid linke ning võimaldab puhtalt massiivandmete laadimise kaudu lehti ilma värskenduseta vahetada. Toetab paralleelseid tühistusi, mälupuhvrit, hooverdamisel eelaadimist, kerimisasendi mällujätmist, 404-lehe kohapealset vahetamist ning laadimise edenemise sündmusi.

## Kasutusnäide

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

## Parameetrid ja ekspordid

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: alustab ruuterit ja tagastab `[go, curState, cacheClear, unmount]`
- Valikulised sätted: `main` (peamine konteiner või selektor, vaikimisi `main.SiteMain`), `skip_li` (eesliide, mida vahele jätta), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Seisundikoodid: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Ruuteri tupla indeksid: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Tagastatava tupla indeksid: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
