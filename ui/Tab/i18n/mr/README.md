# टॅब स्विचिंग घटक (पर्यायी पॅनेल आणि स्थानिक स्थायीकरण समर्थित)

क्रॉस-प्लॅटफॉर्म टॅब बार घटक, जो केवळ नेव्हिगेशन टॅब स्विचिंग आणि सामग्री पॅनेलसह टॅब दृश्य समर्थित करतो.

## वापराचे उदाहरण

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

## पॅरामीटर्स आणि परतावा मूल्य

- `dom`：माउंटिंगसाठी होस्ट नोड
- `item_li`：टॅब कॉन्फिगरेशन अ‍ॅरे `[[val, label, renderPanel?], ...]`, ज्यामध्ये `label` स्ट्रिंग किंवा फंक्शनला समर्थन देते
- `active_val`：डीफॉल्ट निवडलेल्या आयटमचे मूल्य
- `onChange(val)`：निवडलेला आयटम बदलल्यावरचा कॉलबॅक
- `store_key`：पर्यायी `localStorage` स्थायीकरण की नाव
- परत देते `[setVal, unmount]`：सक्रिय स्विचिंग फंक्शन आणि क्लीनअप फंक्शन
