# ট্যাব সুইচিং কম্পোনেন্ট (ঐচ্ছিক প্যানেল ও স্থানীয় স্থায়ীকরণ সমর্থিত)

ক্রস-প্ল্যাটফর্ম ট্যাব বার কম্পোনেন্ট, যা শুধু নেভিগেশন ট্যাব সুইচিং এবং কনটেন্ট প্যানেলসহ ট্যাব ভিউ—উভয়ই সমর্থন করে।

## ব্যবহারের উদাহরণ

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

## প্যারামিটার ও রিটার্ন মান

- `dom`：হোস্ট নোডে মাউন্ট করা
- `item_li`: লেবেল কনফিগারেশন অ্যারে `[[val, label, renderPanel?], ...]`, যার মধ্যে `label` স্ট্রিং বা ফাংশন হিসেবে গ্রহণযোগ্য
- `active_val`: ডিফল্ট নির্বাচিত আইটেমের মান
- `onChange(val)`: নির্বাচিত আইটেম পরিবর্তনে কলব্যাক
- `store_key`: ঐচ্ছিক `localStorage` পারসিস্টেন্সি কী-নাম
- ফেরত দেয় `[setVal, unmount]`: সক্রিয়ভাবে পরিবর্তনকারী ফাংশন ও ক্লিনআপ ফাংশন
