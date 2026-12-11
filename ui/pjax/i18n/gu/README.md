# રિફ્રેશ-રહિત SSG પેજ સોફ્ટ નેવિગેશન અને આઇલેન્ડ લાઇફસાયિકલ

`ui/link` અને Fetch + DOMParser પર આધારિત પ્રોગ્રેસિવ એન્હાન્સમેન્ટ PJAX એન્જિન (માત્ર Web એન્ડ પર લાગુ): સમાન-સોર્સ ટાર્ગેટ HTML સ્વયંચાલિત ખેંચે, હેડર સ્ટાઇલ અને ડિમેન્ડ-બેઝ્ડ મોડ્યુલ સ્ક્રિપ્ટ સિંક કરે, જૂના પેજ આઇલેન્ડ અનમાઉન્ટ કરી નવા પેજ આઇલેન્ડ માઉન્ટ કરે.

## ઉપયોગનું ઉદાહરણ

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## એક્સપોર્ટેડ ઇન્ટરફેસ અને કન્ફિગરેશન કન્સ્ટન્ટ્સ

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` ફોર્મેટ પ્રમાણે કન્ફિગરેશન પાસ કરે (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), અને `[go, unmount]` પાછું આપે
- `pjaxHook(key, mountFn)`: વિવિધ એન્ટ્રી Bundle માટે પેજ આઇલેન્ડ માઉન્ટ કૉલબૅક `mountFn(main, url, path, hash) => unmount` ને ઇડેપોટેન્ટ રીતે રજિસ્ટર કરે
- `pjaxGo(url)`: પ્રોગ્રામેટિક રીતે સાઇટ-ઇન-પેજ રિફ્રેશ-રહિત નેવિગેશન ટ્રિગર કરે
