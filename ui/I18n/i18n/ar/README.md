# زر تبديل اللغات ونافذة اختيار التمرير الافتراضي المنبثقة

تتكامل مع قائمة اللغات من `@i18n.site/lang`، وتستخدم `Box` و`Scroll` لتوفير تجربة تبديل للغات دون الحاجة إلى تحديث الصفحة.

## مثال على الاستخدام

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## وصف الواجهة البرمجية

- تُصدّر افتراضيًا الدالة `I18n(dom, code_li, pop_dom, onPick)` التي تربط زر أيقونة اللغة وتُرجع دالة `unmount()` لإلغاء الربط.
- تُصدّر باسم `i18nOpen(pop_dom, code_li, onPick, onClose)` لفتح نافذة اختيار اللغة مباشرةً.
