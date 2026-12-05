# ટેબ્સ સ્વિચિંગ ઘટક (વૈકલ્પિક પેનલ અને સ્થાનિક સ્થાયીકરણને સમર્થન આપે છે)

ક્રોસ-પ્લેટફોર્મ ટૅબ બાર કમ્પોનેન્ટ, જે શુદ્ધ નેવિગેશન ટૅબ સ્વિચિંગ અને સામગ્રી પેનલ સાથેના ટૅબ વ્યૂને સપોર્ટ કરે છે।

## ઉપયોગનું ઉદાહરણ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## પ્રાચલો અને પ્રતિફલ

- `dom`：માઉન્ટ કરવા માટેનું હોસ્ટ નોડ
- `item_li`：લેબલ કન્ફિગરેશન એરે `[[val, label, renderPanel?], ...]`，જેમાં `label` સ્ટ્રિંગ અથવા ફંક્શન સપોર્ટ કરે છે
- `active_val`：ડિફૉલ્ટ સિલેક્ટેડ આઇટમનું મૂલ્ય
- `onChange(val)`：પસંદ કરેલા આઇટમમાં ફેરફાર થતાં કૉલ થતું કેશબૅક
- `store_key`：વૈકલ્પિક `localStorage` સ્થાયી કીનું નામ
- `[setVal, unmount]` પાછા આપે છે: સક્રિય સ્વિચિંગ ફંક્શન અને સફાઈ ફંક્શન
