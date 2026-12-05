# టాబ్ స్విచ్‌ఇంగ్ కాంపోనెంట్ (ఎంపిక ప్యానెల్‌లు మరియు స్థానిక నిల్వకు మద్దతు)

క్రాస్-ప్లాట్‌ఫారమ్ టాబ్ బార్ కాంపోనెంట్, శుద్ధ నావిగేషన్ టాబ్ స్విచ్‌ఇంగ్ మరియు కంటెంట్ ప్యానెల్‌లతో కూడిన ట్యాబ్ వ్యూలకు మద్దతు ఇస్తుంది.

## ఉపయోగ ఉదాహరణ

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

## పరావరణాలు మరియు పరినామ విలువలు

- `dom`: మౌంట్ హోస్ట్ నోడ్
- `item_li`: టాబ్ కాన్ఫిగరేషన్ అరే `[[val, label, renderPanel?], ...]`, ఇక్కడ `label` స్ట్రింగ్ లేదా ఫంక్షన్‌ను మద్దతు ఇస్తుంది
- `active_val`: డిఫాల్ట్ ఎంపిక చేయిన ఐటెం విలువ
- `onChange(val)`: ఎంపిక చేయిన ఐటెం మార్పుపై కాల్‌బ్యాక్
- `store_key`: ఎంపిక `localStorage` పర్సిస్టెన్స్ కీ పేరు
- తిరిగి `[setVal, unmount]` ఇస్తుంది: అక్టివ్ స్విచ్ ఫంక్షన్ మరియు క్లీన్‌అప్ ఫంక్షన్
