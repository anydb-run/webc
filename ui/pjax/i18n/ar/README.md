# انتقال ناعم لصفحات SSG دون تحديث ودورة حياة الجزر المنعزلة

محرك PJAX معزَّز تدريجيًا يعتمد على `ui/link` وFetch + DOMParser (مخصَّص لبيئة الويب): يسحب تلقائيًا HTML المستهدف من نفس المصدر، ويزامن أنماط الرأس ونصوص الوحدات البرمجية حسب الطلب، ويزيل جزر الصفحة القديمة ويربط جزر الصفحة الجديدة.

## أمثلة الاستخدام

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## الواجهات المصدَّرة وثوابت التهيئة

- `pjaxInit(conf_li)`: يستقبل التهيئة على هيئة `[[PJAX_XXX, val], ...]` (`PJAX_MAIN` و`PJAX_SKIP` و`PJAX_SWAP` و`PJAX_DONE` و`PJAX_CACHE`)، ويعيد `[go, unmount]`
- `pjaxHook(key, mountFn)`: يسجِّل بشكل قابل للتكرار دوالَّ ربط جزر الصفحة `mountFn(main, url, path, hash) => unmount` عبر حزم متعددة الدخول
- `pjaxGo(url)`: يُطلِق برمجيًا انتقالًا داخليًا دون تحديث الصفحة
