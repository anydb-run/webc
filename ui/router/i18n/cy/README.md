# Rhwydrolwr cynnyddol JSON cleient sy'n seiliedig ar fprotocol tabl pur

Rhwystro doleni mewnol o'r un parth, a chyflawni newid tudalennau heb adnewyddu drwy lwytho data tabl pur; yn cefnogi canslo cyfochrog, storio mewn cof, rhaglawthio wrth orffen, cofio safle sgrolio, newid ar y safle pan fydd 404, a hwgiau cynnydd llwytho.

## Enghraifft o ddefnydd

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

## Paramedrau ac allforio

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: mewnbynnu'r rhwydrolwr ac yn dychwelyd `[go, curState, cacheClear, unmount]`
- Cyfluniant dewisiol: `main`（prif gynhwysydd neu ddewiswr, yn ddiofyn `main.SiteMain`）、`skip_li`（sgwario rhagflaenwyr）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Codau cyflwr: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Dinodwyr tŵpl y rhwydrolwr: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Dinodwyr y tŵpl a ddychwelir: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
