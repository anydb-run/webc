# Klientský inkrementálny JSON smerovač založený na protokole čistých polí

Odchytáva odkazy v rámci rovnakej domény a umožňuje prechod medzi stránkami bez obnovenia načítaním údajov v tvare čistých polí. Podporuje súbežné zrušenie, pamäťovú vyrovnávaciu pamäť, predbežné načítanie pri najazdení, zapamätovanie polohy posuvu, prepnutie na mieste pri chybe 404 a háčiky pre priebeh načítavania.

## Príklad použitia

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

## Parametre a exporty

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializuje smerovač a vracia `[go, curState, cacheClear, unmount]`
- Povoliteľné nastavenia: `main` (hlavný kontajner alebo selektor, predvolene `main.SiteMain`), `skip_li` (preskočí prefix), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Kódy stavu: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indexy zložky smerovania: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indexy vracanej zložky: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
