# Side સાઇડ ડ્રોઅર પેનલ

ગ્લાસ-મોર્ફિઝમ સ્લાઇડ-આઉટ સાઇડ ડ્રોઅર કમ્પોનન્ટ, જેમાં `ui/Scroll` વર્ચ્યુઅલ સ્ક્રોલિંગ, ઓવરલેથી બંધ કરવા, Esc શોર્ટકટ અને મોબાઇલ પર સ્વાઇપ ગેસ્ચરથી બંધ કરવાની સુવિધા સંકલિત છે.

## ઉપયોગ

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ડ્રોઅરની સામગ્રી'
  item.onclick = close
  body.append(item)
})

side.open()
```

## પેરામીટર્સ

- `dom`: ડ્રોઅર નોડ માઉન્ટ કરવા માટેનો પેરેન્ટ કન્ટેનર
- `side`: સ્લાઇડ-આઉટ દિશા, વૈકલ્પિક: `'left'` (ડિફૉલ્ટ), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: સામગ્રી રેન્ડર કરવા માટેનો કૉલબૅક, જે ક્લીનઅપ ફંક્શન પાછું આપી શકે છે
- `onClose`: બંધ થતી વખતે ટ્રિગર થતો કૉલબૅક

`{ open, close, toggle, isOpen, body, sync, unmount }` પાછું આપે છે.
