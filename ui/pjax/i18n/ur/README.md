# صفر ریفریش SSG صفحے کی نرم منتقلی اور آئی لینڈ لائف سائیکل

`ui/link` اور Fetch + DOMParser پر مبنی تدریجی بہتری والا PJAX انجن (صرف ویب کے لیے): خودکار طور پر اسی ڈومین کے ہدفی HTML کو کھینچتا ہے، ہیڈ اسٹائلز اور حسبِ ضرورت ماڈیول اسکریپٹس کو ہم وقت کرتا ہے، پرانے صفحے کے آئی لینڈ کو اَن ماؤنٹ کرتا ہے اور نئے صفحے کے آئی لینڈ کو ماؤنٹ کرتا ہے۔

## استعمال کی مثال

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ایکسپورٹ شدہ انٹرفیس اور کنفیگریشن مستقلات

- `pjaxInit(conf_li)`：`[[PJAX_XXX, val], ...]` کی صورت میں کنفیگریشن پاس کریں (`PJAX_MAIN`، `PJAX_SKIP`، `PJAX_SWAP`، `PJAX_DONE`، `PJAX_CACHE`)، `[go, unmount]` واپس کرتا ہے
- `pjaxHook(key, mountFn)`：کئی انٹری پوائنٹ والے Bundleز میں پاور ایڈنٹ طور پر صفحے کے آئی لینڈ ماؤنٹ کال بیک `mountFn(main, url, path, hash) => unmount` رجسٹر کرتا ہے
- `pjaxGo(url)`：پروگرامی طور پر سائٹ کے اندر بغیر ریفریش منتقلی شروع کرتا ہے
