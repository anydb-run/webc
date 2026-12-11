# Side পাৰ্শ্ব ড্ৰয়াৰ পেনেল

কাঁচৰ দৰে দেখা যোৱা স্লাইড-আউট পাৰ্শ্ব ড্ৰয়াৰ কম্পোনেণ্ট; ইয়াত `ui/Scroll` ভাৰ্চুৱেল স্ক্ৰ’ল, মাস্কৰ সহায়ত বন্ধ কৰা, Esc শ্বৰ্টকাট আৰু মোবাইলত স্লাইড জেষ্চাৰে বন্ধ কৰা সুবিধা অন্তৰ্ভুক্ত।

## ব্যৱহাৰ

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ড্ৰয়াৰৰ বিষয়বস্তু'
  item.onclick = close
  body.append(item)
})

side.open()
```

## পেৰামিটাৰ

- `dom`: ড্ৰয়াৰ ন’ড সংযুক্ত কৰিবলগীয়া পিতৃ কণ্টেইনাৰ
- `side`: স্লাইড-আউটৰ দিশ; বিকল্পসমূহ `'left'` (ডিফ’ল্ট), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: বিষয়বস্তু ৰেণ্ডাৰ কৰাৰ কলবেক; ইয়াৰ পৰা ক্লিনআপ ফাংচন ঘূৰাই দিব পাৰি
- `onClose`: বন্ধ হোৱাৰ সময়ত ট্ৰিগাৰ হোৱা কলবেক

`{ open, close, toggle, isOpen, body, sync, unmount }` ঘূৰাই দিয়ে।
