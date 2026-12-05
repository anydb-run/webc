# ट्याब स्विचिङ कम्पोनेन्ट (वैकल्पिक प्यानल र स्थानीय स्थायित्व समर्थन गर्छ)

क्रस-प्लेटफर्म ट्याब बार कम्पोनेन्ट, जसले केवल नेभिगेसन ट्याब स्विचिङ र सामग्री प्यानलसहितको ट्याब दृश्य दुवै समर्थन गर्छ।

## प्रयोगको उदाहरण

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

## प्यारामिटर र रिटर्न मानहरू

- `dom`: माउन्ट गरिने होस्ट नोड
- `item_li`: ट्याब कन्फिगरेसन ऐरे `[[val, label, renderPanel?], ...]`, जहाँ `label` ले स्ट्रिङ वा फङ्सन दुवै समर्थन गर्छ
- `active_val`: डिफल्ट रूपमा चयनित आइटमको मान
- `onChange(val)`: चयनित आइटम परिवर्तन भएपछि चल्ने कलब्याक
- `store_key`: वैकल्पिक `localStorage` स्थायित्व कुञ्जीको नाम
- रिटर्न गर्छ `[setVal, unmount]`: सक्रिय रूपमा स्विच गर्ने फङ्सन र सफाइ फङ्सन
