# Side لوحة الدرج الجانبية

مكوّن درج جانبي زجاجي شبيه بالواقع ينزلق للخارج، مع تمرير افتراضي مدمج من `ui/Scroll` وإغلاق بالقناع، بالإضافة إلى مفتاح الاختصار Esc وإغلاق عبر إيماءة السحب على الأجهزة المحمولة.

## نقاط أساسية للتكامل

مرّر المضيف ودالة `render(body, close)` لإنشاء الدُرج، ثم استدعِ `open()` لعرضه. تُخفي `close()` الدُرج مع الاحتفاظ بمحتواه، ويُنفَّذ `onClose()` الاختياري تلقائيًا. للإزالة الدائمة، استدعِ `unmount()` ليُنفَّذ معه منطق التنظيف المُرجَع من دالة عرض المحتوى.

## الاستخدام

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'محتوى الدرج'
  item.onclick = close
  body.append(item)
})

side.open()
```

## المعلمات

- `dom`: الحاوية الأب التي يُثبَّت فيها عقدة الدرج
- `render(body, close)`: دالة استدعاء لعرض المحتوى، ويمكن أن تُرجع دالة تنظيف
- `side`: اتجاه الانزلاق، والخيارات المتاحة `'left'` (الافتراضي)، `'right'`، `'top'`، `'bottom'`
- `onClose`: دالة استدعاء تُشغَّل عند الإغلاق

تُرجع `{ open, close, toggle, isOpen, body, sync, unmount }`.
