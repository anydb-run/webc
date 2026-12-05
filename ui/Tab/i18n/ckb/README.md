# پێکهاتەی گۆڕینی تابی پەڕە (پشتگیری لە پانێڵی هەڵبژاردەیی و هەڵگرتنی ناوخۆیی)

پێکهاتەی هێڵی تابی چەند-پلاتفۆرمی، پشتگیری لە گۆڕینی تابی تەنها ڕێنیشاندان و دیمەنی تابی پەڕە بە پانێڵی ناوەڕۆک.

## نموونەی بەکارهێنان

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

## پارامەتەر و بەهای گەڕاوە

- `dom`：سپاردن بە گرێی میزبان
- `item_li`：ئارایەی ڕێکخستنی تێگە، `[[val, label, renderPanel?], ...]`، کە تێیدا `label` پشتگیری لە زنجیرەیەکی نووسین یان فانکشن دەکات
- `active_val`：بەهای هەڵبژاردەی پێشوەختە
- `onChange(val)`: کال‌باکی گۆڕانی بڕگەی هەڵبژێردراو
- `store_key`: ناوی کلیلی هەڵگرتنی هەمیشەیی بۆ `localStorage`، هەڵبژاردەیی
- گەڕاندنەوەی `[setVal, unmount]`: فەنکشنی گۆڕینی چالاک و فەنکشنی پاککردنەوە
