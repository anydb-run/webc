# Ródaire incriminteach JSON do chliaint ar phrótacal glan-earraí

Idirgheobhann sé naisc aonfhoinsithe laistigh den shuíomh agus cinníonn sé athrae leathanach gan athnuachan trí shonraí glan-earraí a luchtú; tacaíonn sé le cealaí comhuaineach, taisceadán cuimhne, réamhghabháil le linn cónaí, cuimhneamh ar shuíomh scrollaithe, malartú áitiúil 404 agus crocaí dhul chun cinn luchtaithe.

## Sampla úsáide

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

## Paraiméadair agus aschuir

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: tosaíonn sé an ródaire agus tugann sé ar ais `[go, curState, cacheClear, unmount]`
- Socruithe roghnach: `main` (príomhchoimeádán nó roghnóir, `main.SiteMain` mar rogha réamhshocraithe), `skip_li` (tosghrá a sheachaint), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Cóid stádais: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Taiscmeáin phéire ródaíochta: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Taiscmeáin phéire ar ais: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
