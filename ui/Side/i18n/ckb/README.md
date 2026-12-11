# Side پانێڵی کشوەدەی لاوەکی

پێکهاتەی کشوەدەی لاوەکی شیشەیی بە شێوەی لادان، کە `ui/Scroll` بۆ ڕۆڵکردنی مەجازی و داخستنی بە ماسک، کلیدی کورتەی Esc و لادانی دەست بۆ داخستن لە مۆبایل لەخۆ دەگرێت.

## شێوازی بەکارهێنان

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ناوەڕۆکی کشوەدە'
  item.onclick = close
  body.append(item)
})

side.open()
```

## پارامەتەرەکان

- `dom`: کۆنتەینەری دایکی ئەو نۆدیەی کشوەدەکە پێوە بەستراوە
- `side`: ئاراستەی لادان، هەڵبژاردەکان: `'left'` (پێشەنگ)، `'right'`، `'top'`، `'bottom'`
- `render(body, close)`: کالباکی ڕەندەرکردنی ناوەڕۆک، دەتوانێت فەنکشنێکی پاککردنەوە بگەڕێنێتەوە
- `onClose`: کالباکێک کە لە کاتی داخستندا هەڵدەگیرسێت

`{ open, close, toggle, isOpen, body, sync, unmount }` دەگەڕێنێتەوە.
