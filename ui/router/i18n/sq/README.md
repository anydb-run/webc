# Ruteri me shtesë JSON në anën e klientit, bazuar në protokollin e vargut të pastër

Intercepton lidhjet e brendshme me domen të njëjtë dhe arrin kalimin e faqes pa rifreshim duke ngarkuar të dhëna në formë vargu; mbështet anulimin paralel, memorien e përkohshme, marrjen paraprake me mbajtje treguesi, ruajtjen e pozicionit të rrëshqitjes, kalimin në vend për 404 dhe kthjellësit e përparimit të ngarkimit.

## Shembull përdorimi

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

## Parametrat dhe eksportet

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializon ruterin dhe kthen `[go, curState, cacheClear, unmount]`
- Konfigurime opsionale: `main` (kontejneri kryesor ose zgjedhësi, me vlerën e paracaktuar `main.SiteMain`), `skip_li` (anashkalon parashtesën), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Kodat e gjendjes: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indekset e tuplës së rutës: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indekset e tuplës së kthyer: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
