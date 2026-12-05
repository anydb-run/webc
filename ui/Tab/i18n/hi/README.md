# टैब स्विचिंग घटक (वैकल्पिक पैनल और स्थानीय स्थायीकरण के समर्थन के साथ)

क्रॉस-प्लेटफॉर्म टैब बार घटक, जो शुद्ध नेविगेशन टैब स्विचिंग और संतर्क पैनल सहित टैब व्यू का समर्थन करता है।

## उपयोग उदाहरण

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

## पैरामीटर और लौटाए जाने वाले मान

- `dom`：माउंट होस्ट नोड
- `item_li`：टैब कॉन्फ़िगरेशन ऐरे `[[val, label, renderPanel?], ...]`, जहाँ `label` स्ट्रिंग या फ़ंक्शन का समर्थन करता है
- `active_val`：डिफ़ॉल्ट चयनित आइटम का मान
- `onChange(val)`：चयनित आइटम परिवर्तन पर कॉलबैक
- `store_key`：वैकल्पिक `localStorage` स्थायीकरण की कुंजी-नाम
- लौटता है `[setVal, unmount]`：सक्रिय स्विचिंग फ़ंक्शन और क्लीनअप फ़ंक्शन
