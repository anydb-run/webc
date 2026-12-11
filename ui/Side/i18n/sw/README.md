# Side Paneli ya Ladiba ya Pembeni

Kipengele cha ladiba ya pembeni kinachotiririka kwa mtindo wa kioo (glassmorphism), kikiwa na `ui/Scroll` ya usogeo wa bandia, kufungwa kwa kizui, kifupi cha Esc, na ishara ya kuteleza kufungua kwenye vifaa vya mkononi。

## Matumizi

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Maudhui ya ladiba'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Vigezo

- `dom`: Kipangilio cha kizazi ambapo nodi ya ladiba inasakinishwa
- `side`: Mwelekeo wa kutiririka, unaweza kuchagua `'left'` (chaguo-msingi), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Kazi ya kurudi inayochapisha maudhui, inayoweza kurejesha kazi ya safisha
- `onClose`: Kazi ya kurudi inayofanywa wakati wa kufungwa

Hurejesha `{ open, close, toggle, isOpen, body, sync, unmount }`.
