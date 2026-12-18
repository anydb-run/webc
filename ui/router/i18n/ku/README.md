# Routerê zêdekirina JSON a karyarî li ser protokola tenê-arrê

Girêdanên hundirê malperê yên heman çavkaniyê asteng dike, bi barkirina daneyên tenê-arrê guherandina rûpelê bê nûvekirin pêk tîne; piştgirî dide betalkirina hevdem, depoya bîra navxweyî, pêşbarkirina bi hoverkirinê, bîrkirina cihê skrolê, guherandina li cihê 404 û hookên pêşveçûna barkirinê.

## Mînakên bikaranînê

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

## Parametre û derxistin

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Routerê dest pê dike û `[go, curState, cacheClear, unmount]` vedigere
- Vebijarkên vebijêrkî: `main`（konteynera sereke an hilbijêr, bi xwezayî `main.SiteMain`）、`skip_li`（pêşgirê derbas bike）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Kodên rewşê: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Indeksa tuplea rêçê: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Indeksa tuplea vegerandî: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
