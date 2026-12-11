# Side పక్కన ఉండే డ్రాయర్ ప్యానెల్

గాజు రూపంలో స్లైడ్ అవుతూ బయటకు వచ్చే పక్కన డ్రాయర్ కంపోనెంట్; దీనిలో `ui/Scroll` వర్చువల్ స్క్రోలింగ్, మాస్క్ ద్వారా మూసే వ్యవస్థ, Esc కీబోర్డ్ షార్ట్‌కట్ మరియు మొబైల్‌లో స్లైడ్ చేసి మూసే జెస్చర్‌లు అంతర్నిర్మితంగా ఉన్నాయి.

## ఉపయోగ విధానం

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'డ్రాయర్ కంటెంట్'
  item.onclick = close
  body.append(item)
})

side.open()
```

## పారామీటర్లు

- `dom`: డ్రాయర్ నోడ్‌ను అమర్చే పితృ కంటైనర్
- `side`: బయటకు స్లైడ్ అయ్యే దిశ; ఎంచుకోగల విలువలు `'left'` (డిఫాల్ట్), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: కంటెంట్‌ను రెండర్ చేసే కాల్‌బ్యాక్; క్లీనప్ ఫంక్షన్‌ను తిరిగి ఇవ్వవచ్చు
- `onClose`: మూసేటప్పుడు ప్రేరేపించబడే కాల్‌బ్యాక్

`{ open, close, toggle, isOpen, body, sync, unmount }` అనే ఆబ్జెక్ట్‌ను తిరిగి ఇస్తుంది.
