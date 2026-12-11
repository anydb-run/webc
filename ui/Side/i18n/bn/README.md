# Side পার্শ্ব ড্রয়ার প্যানেল

গ্লাস-মরফিক স্লাইড-আউট পার্শ্ব ড্রয়ার কম্পোনেন্ট, যাতে অন্তর্নির্মিত `ui/Scroll` ভার্চুয়াল স্ক্রলিং, মাস্ক ট্যাপে বন্ধ করা, Esc শর্টকাট এবং মোবাইলে স্লাইড জেস্টারে বন্ধ করার সুবিধা রয়েছে।

## ব্যবহার

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ড্রয়ারের বিষয়বস্তু'
  item.onclick = close
  body.append(item)
})

side.open()
```

## প্যারামিটার

- `dom`: ড্রয়ার নোড মাউন্ট করার পিতৃ-কনটেইনার
- `side`: স্লাইড-আউটের দিক; বিকল্প: `'left'` (ডিফল্ট), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: বিষয়বস্তু রেন্ডার করার কলব্যাক; এটি পরিষ্কারকরণ ফাংশন ফেরত দিতে পারে
- `onClose`: বন্ধ হওয়ার সময় ট্রিগার হওয়া কলব্যাক

`{ open, close, toggle, isOpen, body, sync, unmount }` ফেরত দেয়।
