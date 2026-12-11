# گواستنەوەی نەرمی پەڕەی SSG بەبێ نوێکردنەوە و چرخەی ژیانی دوورگەکان

بزوێنەری PJAX بە شێوەی پەرەپێدانی پلەبەپلە، پشتبەستوو بە `ui/link` و Fetch + DOMParser (تەنها بۆ لایەنی وێب)：بە شێوەی خۆکار HTMLی ئامانجی هەمان سەرچاوە دەهێنێت، شێوازی سەردێڕ و اسکریپتە مۆدیولییە پێویستەکان هاوکات دەکات، دوورگەی پەڕەی کۆن لەکار دەخات و دوورگەی پەڕەی نوێ دادەمەزرێنێت.

## نموونەی بەکارهێنان

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ڕووکارەکانی هێنانەوە و نەگۆڕەکانی ڕێکخستن

- `pjaxInit(conf_li)`：ڕێکخستنەکان بە شێوەی `[[PJAX_XXX, val], ...]` دەنێرێت (`PJAX_MAIN`، `PJAX_SKIP`، `PJAX_SWAP`، `PJAX_DONE`، `PJAX_CACHE`) و `[go, unmount]` دەگەڕێنێتەوە
- `pjaxHook(key, mountFn)`：لە نێوان چەندین خاڵی دەستپێکی Bundle، کۆڵبەری دواکەوتووی دامەزراندنی دوورگەی پەڕە `mountFn(main, url, path, hash) => unmount` بە شێوەی هاوتاکانە تۆمار دەکات
- `pjaxGo(url)`：بە شێوەی بەرنامەیی گواستنەوەی ناو ماڵپەڕ بەبێ نوێکردنەوە دەخاتە بواری کار
