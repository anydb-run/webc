# টেব সুইচ কৰা কম্পোনেণ্ট（বিকল্প পেনেল আৰু স্থানীয় স্থায়ীকৰণ সমৰ্থন কৰে）

ক্ৰছ-প্লেটফৰ্ম টেব বাৰ কম্পোনেণ্ট，যিয়ে পৰিসাধক-মাত্ৰ টেব সুইচ কৰা আৰু বিষয়বস্তু-পেনেল সহ পিক-টাব ভিউ দুয়োটাই সমৰ্থন কৰে।

## ব্যৱহাৰৰ উদাহৰণ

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

## পেৰামিটাৰ আৰু ৰিটাৰ্ন মান

- `dom`：হোষ্ট ন'ডত মাউণ্ট কৰা
- `item_li`：টেব কনফিগাৰেচন এৰে `[[val, label, renderPanel?], ...]`，য'ত `label`-এ ষ্ট্ৰিং বা ফাংচন—দুয়োটা সমৰ্থন কৰে
- `active_val`：ডিফল্টভাৱে নিৰ্বাচিত আইটেমৰ মান
- `onChange(val)`：নিৰ্বাচিত আইটেম সলনি হ'লে কলবেক
- `store_key`：বিকল্প `localStorage` স্থায়ীকৰণ কীৰ নাম
- ৰিটাৰ্ন কৰে `[setVal, unmount]`：সক্ৰিয়ভাৱে সুইচ কৰাৰ ফাংচন আৰু ক্লিনআপ ফাংচন
