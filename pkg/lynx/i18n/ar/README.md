# @webc.site/lynx

مكتبة Lynx (https://lynxjs.org/) بدون React، والتي توفر تغليف Element PAPI الأساسي ومكتبة جسور متعددة اللغات ثنائية الخيوط.

توفير بدائل عقدة مطابقة للتوقيع الخاص بـ [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)، بحيث يمكن تجميع نفس كود المكونات مباشرةً إلى `main.lynx.bundle` دون الحاجة إلى طبقة تشغيل خاصة بإطار عمل.

## استخدام

العرض التوضيحي مأخوذ من [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// تثبيت عرض عداد متعدد المنصات في العقدة الجذرية لصفحة Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

عند بدء تشغيل الخيط الرئيسي والخيط الخلفي، يمكن ربط `mtsI18nBind` و`btsI18nBind` و`eventDispatch` على التوالي لإتمام التصيير والجلب عند الطلب:

```js
globalThis.__webcEvent = eventDispatch
```

## واجهة

### أساسيات العقد والأحداث

تصدّر النقطة الافتراضية مجموعة أساسيات تتطابق توقيعاتها مع جانب Web:

- إنشاء العقد: `$new`، `$div`، `$b`، `$span`، `$a` (تُرسل إلى `__CreateView` / `__CreateText` / `__CreateElement`)، `$img` (`__CreateImage`)، `$scroll` (`__CreateScrollView`) و`$root()`
- تحديث العقد: `$txt(el, text)` (تُحافظ داخليًا على `__CreateText` و`__CreateRawText` عبر `WeakMap` وتدمجها في تحديث المهمة المجهرية)، `$cls`، `$attr`، `$style`، `$add`، `$ins`، `$rm`
- آلية الأحداث: `$on(el, evt, fn)` يستغل `__AddEvent` بشكل متعدد المسارات بناءً على العلامة ومجموعة الدوال المرجعة (تُرسل `click` إلى `tap`)؛ `eventDispatch(token, evt_data)` يُعاد توجيهه عبر النقطة العالمية لتحفيز الدوال المسجلة
- توافق العنصر البديل: يعيد `$esc()` دالة فك ارتباط غير فعّالة (no-op)، مما يتيح للمنطق البرمجي الاستدعاء غير المشروط

### دورة حياة الصفحة والتحديث

الاستيراد من `@webc.site/lynx/page.js`:

- `pageInit(page)`: تسجيل العقدة الجذرية للصفحة `PAGE` والمعرّف `__GetElementUniqueID`
- `renderFlagSet(flag)`: تحديد ما إذا كانت في مرحلة العرض المتزامن للإطار الأول؛ لا تُضاف مهام فرعية إضافية للتحديث خلال هذه المرحلة
- `flushSchedule()` / `flushNow()`: دمج تغييرات DOM الأولية المتعددة عبر مهمة فرعية، والاستدعاء الموحّد لـ `__FlushElementTree`

### جسر حزم اللغة عبر الخيطين

الاستيراد من `@webc.site/lynx/bridge.js` (أسماء الثوابت `MSG_I18N_LOAD` و`MSG_I18N_DATA` معرَّفة في `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: الاستماع إلى `webc:i18n:data` في الخيط الرئيسي، وكتابة حزمة اللغة إلى كاش وقت التشغيل ثم تحديث الصفحة عند استلامها
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: الاستماع إلى `webc:i18n:load` في الخيط الخلفي، وطلب حزمة JSON المضغوطة للغة المقابلة وفق `lang_map` ثم إرسالها إلى الخيط الرئيسي

### clipWrite

الاستيراد من `@webc.site/lynx/clip.js`، وكتابة محتوى الحافظة إلى المضيف عبر `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

الاستيراد من `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: ضبط اتجاه التمرير في `scroll-view` وإخفاء شريط التمرير النظامي، والاستماع إلى أحداث `scroll` و`contentsizechanged` لمزامنة موضع المؤشر والشفافية، والإرجاع `[sync, unmount]`.
