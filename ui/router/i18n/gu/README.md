# શુદ્ધ એરે પ્રોટોકોલ પર આધારિત ક્લાયન્ટ JSON ઇન્ક્રિમેન્ટલ રાઉટર

સમાન-મૂળ સાઇટ-આંતરિક લિંક્સને ઇન્ટરસેપ્ટ કરે છે, શુદ્ધ એરે ડેટા લોડ કરીને રિફ્રેશ વગર પેજ સ્વિચ કરે છે; સમકાલીન રદ, મેમરી કૅશ, હોવર પ્રીફેચ, સ્ક્રોલ સ્થિતિ સ્મૃતિ, 404 ઓન-સ્પોટ સ્વિચ અને લોડિંગ પ્રગતિ હુક્સનું સમર્થન છે.

## ઉપયોગનું ઉદાહરણ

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

## પેરામીટર અને એક્સપોર્ટ

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：રાઉટરને ઇનિશિયલાઇઝ કરે છે અને `[go, curState, cacheClear, unmount]` પાછું આપે છે
- વૈકલ્પિક કૉન્ફિગરેશન：`main`（મુખ્ય કન્ટેનર અથવા સિલેક્ટર, ડિફૉલ્ટ `main.SiteMain`）、`skip_li`（પ્રીફિક્સ સ્કિપ કરો）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- સ્ટેટસ કોડ：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- રાઉટ ટુપલ ઇન્ડેક્સ：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- પાછા ફરતા ટુપલ ઇન્ડેક્સ：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
