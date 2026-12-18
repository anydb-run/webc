# Routeri ya Inkmrenti ya JSON ya Mtumiaji Kulingana na Mkataba wa Mfululuo Safi

Huzuia viungo vya ndani vya tovuti ya asili ile ile, kupitia kupakia data ya mfululuo safi hupitisha kubadilisha kurasa bila kupakia upya; huunga mkono kughairi kwa wakati mmoja, hifadhi ya kumbukumbu, kupakia mapema wakati wa kuelekeza, kuhifadhi nafasi ya kuteleza, kubadilisha mahali pa 404 na vinyunyizi vya maendeleo ya kupakia.

## Mfano wa Matumizi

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

## Vigezo na Kutolewa

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: huanzisha routeri na kurudisha `[go, curState, cacheClear, unmount]`
- Mipangilio ya hiari: `main` (kiomo kikuu au chaguzi, chaguo-msingi ni `main.SiteMain`), `skip_li` (kupuuza kiambishi cha awali), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Msimbo wa hali: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indexi ya tuple ya njia: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indexi ya tuple iliyorudishwa: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
