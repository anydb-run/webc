# ট্যাব সুইচিং কম্পোনেন্ট (সিলিস কনকেভ কর্নার ও স্থায়ীকরণ সমর্থন)

ক্রস-প্ল্যাটফর্ম ট্যাব বার কম্পোনেন্ট, যা শুদ্ধ নেভিগেশন সুইচিং, কাস্টম ট্যাব রেন্ডারিং এবং কনটেন্ট প্যানেলসহ মসৃণ অবনত-কোণ ট্যাব ভিউ সমর্থন করে।

## ব্যবহারের উদাহরণ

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

## প্যারামিটার ও রিটার্ন মান

- `dom`：হোস্ট নোডে মাউন্ট করা
- `item_li`: ট্যাব কনফিগারেশন অ্যারে `[[val, label, renderPanel?, labelRender?], ...]`, `label` সর্বদা স্ট্রিং, `labelRender(btn)` বোতামের ভেতরে কাস্টম কনটেন্ট মাউন্ট করতে ব্যবহৃত
- `active_val`: ডিফল্ট নির্বাচিত আইটেমের মান
- `onChange(val)`: নির্বাচিত আইটেম পরিবর্তনে কলব্যাক
- `store_key`: ঐচ্ছিক `localStorage` পারসিস্টেন্সি কী-নাম
- ফেরত দেয় `[setVal, setLabels, unmount]`: সক্রিয় সুইচ ফাংশন, অবস্থান অনুযায়ী ট্যাব টেক্সট আপডেট করার ফাংশন `setLabels([label, ...])` এবং ক্লিনআপ ফাংশন
