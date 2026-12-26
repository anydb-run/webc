# Side Paneli ya Ladiba ya Pembeni

Kipengele cha ladiba ya pembeni kinachotiririka kwa mtindo wa kioo (glassmorphism), kikiwa na `ui/Scroll` ya usogeo wa bandia, kufungwa kwa kizui, kifupi cha Esc, na ishara ya kuteleza kufungua kwenye vifaa vya mkononi。

## Vilele vya muhimu vya uunganisho

Ingiza host na `render(body, close)` ili kuunda drawer, kisha utumie `open()` kuionyesha. `close()` huficha drawer huku ikihifadhi maudhui, na `onClose()` inayoweza kuwepo hutekelezwa pamoja nayo. Ili kufuta kabisa, utumie `unmount()`, ambayo pia hutekeleza mantiki ya usafishaji iliyorudishwa na kazi ya kuandaa maudhui.

## Matumizi

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Maudhui ya ladiba'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Vigezo

- `dom`: Kipangilio cha kizazi ambapo nodi ya ladiba inasakinishwa
- `render(body, close)`: Kazi ya kurudi inayochapisha maudhui, inayoweza kurejesha kazi ya safisha
- `side`: Mwelekeo wa kutiririka, unaweza kuchagua `'left'` (chaguo-msingi), `'right'`, `'top'`, `'bottom'`
- `onClose`: Kazi ya kurudi inayofanywa wakati wa kufungwa

Hurejesha `{ open, close, toggle, isOpen, body, sync, unmount }`.
