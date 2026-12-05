# مكوّن تبديل التبويبات (مع دعم الألواح الاختيارية والاستمرارية المحلية)

مكوّن شريط تبويبات متعدد المنصات، يدعم تبديل التبويبات التنقل البحت وعرض التبويبات مع ألواح المحتوى.

## مثال على الاستخدام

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

## المعلمات والقيم المُعادة

- `dom`：عقدة المضيف للتثبيت عليها
- `item_li`：مصفوفة إعدادات التبويبات `[[val, label, renderPanel?], ...]`، حيث تدعم `label` النص أو الدالة
- `active_val`：قيمة العنصر المحدد افتراضياً
- `onChange(val)`：دالة الاستدعاء عند تغيير العنصر المحدد
- `store_key`：اسم مفتاح استمرارية `localStorage` (اختياري)
- تُعيد `[setVal, unmount]`：دالة التبديل النشط ودالة التنظيف
