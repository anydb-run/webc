# Side لوحة الدرج الجانبية

مكوّن درج جانبي زجاجي شبيه بالواقع ينزلق للخارج، مع تمرير افتراضي مدمج من `ui/Scroll` وإغلاق بالقناع، بالإضافة إلى مفتاح الاختصار Esc وإغلاق عبر إيماءة السحب على الأجهزة المحمولة.

## الاستخدام

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'محتوى الدرج'
  item.onclick = close
  body.append(item)
})

side.open()
```

## المعلمات

- `dom`: الحاوية الأب التي يُثبَّت فيها عقدة الدرج
- `side`: اتجاه الانزلاق، والخيارات المتاحة `'left'` (الافتراضي)، `'right'`، `'top'`، `'bottom'`
- `render(body, close)`: دالة استدعاء لعرض المحتوى، ويمكن أن تُرجع دالة تنظيف
- `onClose`: دالة استدعاء تُشغَّل عند الإغلاق

تُرجع `{ open, close, toggle, isOpen, body, sync, unmount }`.
