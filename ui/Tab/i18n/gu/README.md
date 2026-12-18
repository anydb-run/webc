# ટૅબ સ્વિચિંગ ઘટક (સીમલેસ નોચ્ડ કોર્નર અને પર્સિસ્ટન્સ માટે સપોર્ટ)

ક્રોસ-પ્લેટફોર્મ ટૅબ બાર કમ્પોનેન્ટ, જે શુદ્ધ નેવિગેશન સ્વિચિંગ, કસ્ટમ ટૅબ રેન્ડરિંગ અને સામગ્રી પેનલવાળી સીમલેસ કન્કેવ-કોર્નર ટૅબ વ્યૂનું સમર્થન કરે છે.

## ઉપયોગનું ઉદાહરણ

```js
const [setVal, setLabels, unmount] = Tab(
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
- `item_li`: ટૅબ કન્ફિગરેશન એરે `[[val, label, renderPanel?, labelRender?], ...]`, `label` હંમેશા સ્ટ્રિંગ રહે છે, `labelRender(btn)` બટનની અંદર કસ્ટમ કન્ટેન્ટ માઉન્ટ કરવા માટે વપરાય છે
- `active_val`：ડિફૉલ્ટ સિલેક્ટેડ આઇટમનું મૂલ્ય
- `onChange(val)`：પસંદ કરેલા આઇટમમાં ફેરફાર થતાં કૉલ થતું કેશબૅક
- `store_key`：વૈકલ્પિક `localStorage` સ્થાયી કીનું નામ
- પાછું ફાવે છે `[setVal, setLabels, unmount]`: સક્રિય સ્વિચિંગ ફંક્શન, પોઝિશન મુજબ ટૅબ ટેક્સ્ટ અપડેટ કરવાનું ફંક્શન `setLabels([label, ...])` અને ક્લીનઅપ ફંક્શન
