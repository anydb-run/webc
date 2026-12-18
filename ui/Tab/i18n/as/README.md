# টেব সুইচিং কম্পোনেণ্ট (নিৰ্বিঘ্ন ভিতৰুৱা কোণ আৰু স্থায়ীকৰণ সমৰ্থন কৰে)

ক্ৰছ-প্লেটফৰ্ম টেব বাৰ কম্পোনেণ্ট, যিয়ে কেৱল নেভিগেচন সলনি, কাষ্টম টেব ৰেণ্ডাৰিং আৰু কন্টেণ্ট পেনেলযুক্ত মসৃণ অন্তৰ্মুখী-কোণযুক্ত টেব ভিউ সমৰ্থন কৰে।

## ব্যৱহাৰৰ উদাহৰণ

```js
const [setVal, setLabels, unmount] = Tab(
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
- `item_li`：টেব কনফিগাৰেচন এৰে `[[val, label, renderPanel?, labelRender?], ...]`，`label` স্থায়ীভাৱে ষ্ট্ৰিং, `labelRender(btn)`-এ বুটামৰ ভিতৰত কাষ্টম কন্টেণ্ট মাউণ্ট কৰিবলৈ ব্যৱহাৰ কৰা হয়
- `active_val`：ডিফল্টভাৱে নিৰ্বাচিত আইটেমৰ মান
- `onChange(val)`：নিৰ্বাচিত আইটেম সলনি হ'লে কলবেক
- `store_key`：বিকল্প `localStorage` স্থায়ীকৰণ কীৰ নাম
- প্ৰত্যাৱৰ্তন `[setVal, setLabels, unmount]`：সক্ৰিয়ভাৱে সলনি কৰা ফাংচন, স্থান অনুসৰি টেবৰ টেক্স্ট আপডেট কৰা ফাংচন `setLabels([label, ...])` আৰু ক্লিনআপ ফাংচন
