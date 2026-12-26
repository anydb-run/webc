# توجيه العميل والتبديل بين الصفحات

هيِّئ التوجيه باستخدام أربع دوال إلزامية. بعد تكوين السلوكيات الاختيارية، استدعِ `mount(main)` لربط الحاوية الرئيسية والبدء في اعتراض الروابط داخل الموقع.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## الدوال الأربع الإلزامية

- `routeParse(pathname, hash)` تُرجع `[lang, out, hash, canonicalPath?]`، وهي على التوالي: اللغة، ومعرف الصفحة، ونقطة الارتساء، والمسار المعياري.
- `pageLoad(lang, out, signal)` تجلب بيانات الصفحة وتُرجع `[RT_OK, page_li, side_li?]`. عند عدم العثور على الصفحة تُرجع `[RT_NOT_FOUND, page_li]`، وعند فشل الشبكة تُرجع `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` تُحمّل وحدة العرض، حيث `is_nf` تُشير إلى ما إذا كانت الصفحة من نوع 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` تثبّت العرض، ويمكنها إرجاع دالة إلغاء تثبيت خاصة بهذه الصفحة.

## السلوكيات الاختيارية

- `setKeepScroll(['ui/index'])` تُحدّد قائمة بمعرفات الصفحات التي يجب الاحتفاظ بموضع التمرير الخاص بها. عند المغادرة يُحفَظ الموضع وفقًا للمسار ومعلمات الاستعلام، وعند العودة عبر رابط عادي يُستعاد الموضع فور تثبيت العرض. الروابط التي تحتوي على نقطة ارتساء تُعطي الأولوية للانتقال إلى الهدف، مع استمرار استعادة الموضع عند المغادرة عند استخدام زرّي التقدم والتراجع في المتصفح.
- `setSkip(prefix_li)` تُعيّن بادئات المسارات المراد تخطّيها. تُستخدم `setHashRoute(true)` لتوجيه نقاط الارتساء في وضع عدم الاتصال. وتُعطّل `setCache(false)` و`setPrefetch(false)` ذاكرة التخزين المؤقت للصفحات والاسترجاع المسبق عند التحويم على التوالي.
- `setOnStart(fn)` تنفّذ `fn(url)` قبل الطلب، ويمكنها إرجاع دالة تدل على إيقاف التحميل. وتوفّر `setInitialCleanup(fn)` منطق إلغاء تثبيت الصفحة الأولية.
- `setOnSwap(fn)` تنفّذ `fn(page_li, side_li, route_li, is_nf, signal)` قبل استبدال العرض. `setOnDone(fn)` تنفّذ `fn(url, canonicalPath, hash, is_nf)` بعد اكتمال العملية. `setOnError(fn)` تستقبل `fn(url, err)`.

## عمليات الصفحة

`go(url, force?)` تبدأ التنقل، `curState()` تقرأ الموضع الحالي، `cacheClear()` تفريغ ذاكرة التخزين المؤقت. عند مغادرة التطبيق استدعِ `unmount()` لإيقاف الطلبات قيد التنفيذ وإزالة المستمعين وإلغاء تثبيت الصفحة الحالية.
