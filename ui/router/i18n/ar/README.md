# مُوجِّه JSON تفاضلي للعميل يعتمد على بروتوكول المصفوفات البحتة

يعترض الروابط الداخلية ضمن النطاق نفسه، ويُنفِّذ التنقُّل بين الصفحات دون تحديث عبر تحميل بيانات المصفوفة البحتة، مع دعم الإلغاء المتزامن، والتخزين المؤقت في الذاكرة، والاسترداد المسبق عند التحويم، وحفظ موضع التمرير، والتبديل في المكان عند حدوث خطأ 404، وخطافات متابعة تقدُّم التحميل.

## أمثلة الاستخدام

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## المعلمات والمُصدَّرات

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: تُهيِّئ المُوجِّه وتُرجِع `[go, curState, cacheClear, unmount]`
- إعدادات اختيارية: `main` (حاوية رئيسية أو محدد، الافتراضي `main.SiteMain`)، `skip_li` (تجاوز البادئة)، `cache`، `prefetch`، `onSwap`، `onDone`، `onErr`، `initUn`، `onStart`
- رموز الحالة: `RT_OK` (`0`)، `RT_NOT_FOUND` (`1`)، `RT_NET_ERR` (`2`)
- فهارس عناصر صف المسار: `R_LANG` (`0`)، `R_OUT` (`1`)، `R_HASH` (`2`)، `R_CANON` (`3`)
- فهارس عناصر الصف المُرجَع: `RT_GO` (`0`)، `RT_CUR` (`1`)، `RT_CLEAR` (`2`)، `RT_UNMOUNT` (`3`)
